import { INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import { AppModule } from '../src/app.module';
import { configureApp } from '../src/app.setup';
import { ThrottlerGuard } from '@nestjs/throttler';

interface TestUser {
  email: string;
  password: string;
  token: string;
  householdId: string;
}

describe('Pantry Manager (e2e)', () => {
  let app: INestApplication;
  let alice: TestUser;
  let bob: TestUser;
  const run = Date.now(); // уникални имейли, за да няма конфликти между пускания
  const http = () => request(app.getHttpServer());
  const auth = (u: TestUser) => ({ Authorization: `Bearer ${u.token}` });
  const inDays = (n: number) =>
    new Date(Date.now() + n * 86_400_000).toISOString().slice(0, 10);

  async function signUp(name: string): Promise<TestUser> {
    const email = `${name}-${run}@example.com`;
    const password = 'parola123';
    await http()
      .post('/auth/register')
      .send({ email, password, displayName: name })
      .expect(201);
    const login = await http()
      .post('/auth/login')
      .send({ email, password })
      .expect(200);
    const token = login.body.accessToken as string;
    const households = await http()
      .get('/households')
      .set('Authorization', `Bearer ${token}`)
      .expect(200);
    return {
      email,
      password,
      token,
      householdId: households.body[0].id as string,
    };
  }

  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({ imports: [AppModule] })
      .overrideGuard(ThrottlerGuard)
      .useValue({ canActivate: () => true })
      .compile();

    app = moduleRef.createNestApplication();
    configureApp(app);
    await app.init();
    alice = await signUp('alice');
    bob = await signUp('bob');
  });

  afterAll(async () => {
    await app.close();
  });

  describe('auth', () => {
    it('cancels duplicate registration with 409', () =>
      http()
        .post('/auth/register')
        .send({
          email: alice.email,
          password: 'parola123',
          displayName: 'Alice',
        })
        .expect(409));

    it('declines wrong password with 401', () =>
      http()
        .post('/auth/login')
        .send({ email: alice.email, password: 'greshna123' })
        .expect(401));

    it('requires token for /auth/me', async () => {
      await http().get('/auth/me').expect(401);
      await http().get('/auth/me').set(auth(alice)).expect(200);
    });

    const cookieOf = (res: request.Response) =>
      (res.headers['set-cookie'] as unknown as string[])
        .map((c) => c.split(';')[0])
        .join('; ');

    it('refresh token is used only once', async () => {
      const login = await http()
        .post('/auth/login')
        .send({ email: alice.email, password: alice.password })
        .expect(200);
      const cookie = cookieOf(login);

      await http().post('/auth/refresh').set('Cookie', cookie).expect(200);
      await http().post('/auth/refresh').set('Cookie', cookie).expect(401);
    });

    it('after logout refresh token does not work', async () => {
      const login = await http()
        .post('/auth/login')
        .send({ email: bob.email, password: bob.password })
        .expect(200);
      const cookie = cookieOf(login);

      await http().post('/auth/logout').set({ cookie }).expect(204);
      await http().post('/auth/refresh').set({ cookie }).expect(401);
    });
  });

  describe('isolation between households', () => {
    let itemId: string;
    let listId: string;

    beforeAll(async () => {
      const item = await http()
        .post(`/households/${alice.householdId}/pantry-items`)
        .set(auth(alice))
        .send({ name: 'Мляко', quantity: 1, unit: 'l' })
        .expect(201);
      itemId = item.body.id as string;

      const list = await http()
        .post(`/households/${alice.householdId}/shopping-lists`)
        .set(auth(alice))
        .send({ name: 'Списък' })
        .expect(201);
      listId = list.body.id as string;
    });

    it('without token everything returns 401', async () => {
      await http().get('/households').expect(401);
      await http().get('/pantry-items').expect(401);
      await http()
        .get(`/households/${alice.householdId}/pantry-items`)
        .expect(401);
    });

    it('Bob does not see Alice`s households', async () => {
      await http()
        .get(`/households/${alice.householdId}`)
        .set(auth(bob))
        .expect(404);
    });

    it('Bob can`t read, add, change or delete products belonging to Alice', async () => {
      const base = `/households/${alice.householdId}/pantry-items`;
      await http().get(base).set(auth(bob)).expect(404);
      await http()
        .post(base)
        .set(auth(bob))
        .send({ name: 'X', quantity: 1, unit: 'kg' })
        .expect(404);
      await http().get(`${base}/${itemId}`).set(auth(bob)).expect(404);
      await http()
        .patch(`${base}/${itemId}`)
        .set(auth(bob))
        .send({ quantity: 5 })
        .expect(404);
      await http().delete(`${base}/${itemId}`).set(auth(bob)).expect(404);
    });

    it('Bob can`t see Alice`s lists', async () => {
      const base = `/households/${alice.householdId}/shopping-lists`;
      await http().get(base).set(auth(bob)).expect(404);
      await http().get(`${base}/${listId}`).set(auth(bob)).expect(404);
      await http()
        .post(`${base}/${listId}/transfer`)
        .set(auth(bob))
        .expect(404);
    });

    it('Bob`s overview does not contain any products of Alice', async () => {
      const res = await http().get('/pantry-items').set(auth(bob)).expect(200);
      expect(res.body.data).toEqual([]);
    });

    it('no products of Alice have been changed', async () => {
      const res = await http()
        .get(`/households/${alice.householdId}/pantry-items/${itemId}`)
        .set(auth(alice))
        .expect(200);
      expect(res.body.quantity).toBe(1);
    });
  });

  describe('pantry', () => {
    const base = () => `/households/${alice.householdId}/pantry-items`;

    it('rejects invalid data with 400', async () => {
      await http()
        .post(base())
        .set(auth(alice))
        .send({ name: 'X', quantity: -1, unit: 'kg' })
        .expect(400);
      await http()
        .post(base())
        .set(auth(alice))
        .send({ name: 'X', quantity: 1, unit: 'kg', packageSize: 500 })
        .expect(400);
      await http()
        .post(base())
        .set(auth(alice))
        .send({ name: 'X', quantity: 1, unit: 'kg', color: 'red' })
        .expect(400);
    });

    it('PATCH does not overwrite unsent fields and rejects null for name', async () => {
      const created = await http()
        .post(base())
        .set(auth(alice))
        .send({ name: 'Cheese', quantity: 2, unit: 'piece', category: 'dairy' })
        .expect(201);
      const id = created.body.id as string;

      const patched = await http()
        .patch(`${base()}/${id}`)
        .set(auth(alice))
        .send({ quantity: 1.5 })
        .expect(200);
      expect(patched.body.quantity).toBe(1.5);
      expect(patched.body.name).toBe('Cheese');
      expect(patched.body.category).toBe('dairy');

      await http()
        .patch(`${base()}/${id}`)
        .set(auth(alice))
        .send({ name: null })
        .expect(400);
    });

    it('filtrates expiring and hides eaten', async () => {
      const created = await http()
        .post(base())
        .set(auth(alice))
        .send({
          name: 'Sour milk',
          quantity: 1,
          unit: 'piece',
          expirationDate: inDays(3),
        })
        .expect(201);
      const id = created.body.id as string;

      const soon = await http()
        .get(`${base()}?expiringInDays=7`)
        .set(auth(alice))
        .expect(200);
      expect(soon.body.data.map((i: { id: string }) => i.id)).toContain(id);

      await http()
        .patch(`${base()}/${id}/status`)
        .set(auth(alice))
        .send({ status: 'consumed' })
        .expect(200);

      const active = await http().get(base()).set(auth(alice)).expect(200);
      expect(active.body.data.map((i: { id: string }) => i.id)).not.toContain(
        id,
      );

      const consumed = await http()
        .get(`${base()}?status=consumed`)
        .set(auth(alice))
        .expect(200);
      expect(consumed.body.data.map((i: { id: string }) => i.id)).toContain(id);
    });
  });

  describe('shopping list', () => {
    it('transfers only ticked off products to the pantry', async () => {
      const lists = `/households/${alice.householdId}/shopping-lists`;
      const list = await http()
        .post(lists)
        .set(auth(alice))
        .send({ name: 'Week' })
        .expect(201);
      const listId = list.body.id as string;

      const eggs = await http()
        .post(`${lists}/${listId}/items`)
        .set(auth(alice))
        .send({ name: 'Eggs', quantity: 10 })
        .expect(201);
      await http()
        .post(`${lists}/${listId}/items`)
        .set(auth(alice))
        .send({ name: 'Bread' })
        .expect(201);
      await http()
        .patch(`${lists}/${listId}/items/${eggs.body.id}`)
        .set(auth(alice))
        .send({ isCompleted: true })
        .expect(200);

      const first = await http()
        .post(`${lists}/${listId}/transfer`)
        .set(auth(alice))
        .expect(200);
      expect(first.body).toEqual({ transferred: 1 });

      const second = await http()
        .post(`${lists}/${listId}/transfer`)
        .set(auth(alice))
        .expect(200);
      expect(second.body).toEqual({ transferred: 0 });

      const after = await http()
        .get(`${lists}/${listId}`)
        .set(auth(alice))
        .expect(200);
      expect(after.body.items.map((i: { name: string }) => i.name)).toEqual([
        'Bread',
      ]);

      const pantry = await http()
        .get(`/households/${alice.householdId}/pantry-items?search=Eggs`)
        .set(auth(alice))
        .expect(200);
      expect(pantry.body.data).toHaveLength(1);
    });
  });
  describe('household settings', () => {
    const url = () => `/households/${alice.householdId}`;

    it('Owner renames household successfully', async () => {
      const res = await http()
        .patch(url())
        .set(auth(alice))
        .send({ name: '  Our flat  ' })
        .expect(200);
      expect(res.body.name).toBe('Our flat');
    });

    it('Empty name 400', () =>
      http().patch(url()).set(auth(alice)).send({ name: '   ' }).expect(400));

    it('other user receives 404', () =>
      http().patch(url()).set(auth(bob)).send({ name: 'Hacked' }).expect(404));
  });

  describe('invitations and members', () => {
    let householdId: string;
    let carol: TestUser;
    let dave: TestUser;
    let first: { id: string; token: string };

    const base = () => `/households/${householdId}`;

    const invite = async (maxUses?: number) => {
      const res = await http()
        .post(`${base()}/invitations`)
        .set(auth(alice))
        .send(maxUses ? { maxUses } : {})
        .expect(201);
      return res.body as { id: string; token: string; maxUses: number };
    };

    const accept = (token: string, user: TestUser) =>
      http().post(`/invitations/${token}/accept`).set(auth(user));

    const members = async (user: TestUser) =>
      (await http().get(`${base()}/members`).set(auth(user)).expect(200))
        .body as {
        id: string;
        userId: string;
        role: string;
      }[];

    const usedCount = async (invitationId: string) => {
      const list = await http()
        .get(`${base()}/invitations`)
        .set(auth(alice))
        .expect(200);
      return (list.body as { id: string; usedCount: number }[]).find(
        (i) => i.id === invitationId,
      )?.usedCount;
    };

    beforeAll(async () => {
      const created = await http()
        .post('/households')
        .set(auth(alice))
        .send({ name: 'Invites' })
        .expect(201);
      householdId = created.body.id as string;
      carol = await signUp('carol');
      dave = await signUp('dave');
    });

    it('creates an invitation and exposes the token only once', async () => {
      first = await invite();
      expect(first.token).toHaveLength(43);

      const list = await http()
        .get(`${base()}/invitations`)
        .set(auth(alice))
        .expect(200);
      const item = (list.body as { id: string }[]).find(
        (i) => i.id === first.id,
      );
      expect(item).toBeDefined();
      expect(item).not.toHaveProperty('token');
      expect(await usedCount(first.id)).toBe(0);
    });

    it('previews an invitation publicly and reveals only the household name', async () => {
      const res = await http().get(`/invitations/${first.token}`).expect(200);
      expect(res.body).toEqual({ householdName: 'Invites' });

      await http().get('/invitations/not-a-token').expect(404);
      await http()
        .get(`/invitations/${'A'.repeat(43)}`)
        .expect(404);
    });

    it('requires authentication to accept an invitation', () =>
      http().post(`/invitations/${first.token}/accept`).expect(401));

    it('lets a new user join and counts the use only once', async () => {
      const joined = await accept(first.token, bob).expect(200);
      expect(joined.body).toEqual({ householdId, alreadyMember: false });

      const again = await accept(first.token, bob).expect(200);
      expect(again.body).toEqual({ householdId, alreadyMember: true });

      expect(await usedCount(first.id)).toBe(1);
    });

    it('does not change anything when the owner accepts their own invitation', async () => {
      const res = await accept(first.token, alice).expect(200);
      expect(res.body).toEqual({ householdId, alreadyMember: true });
      expect(await usedCount(first.id)).toBe(1);
    });

    it('lists members with roles, but only to members', async () => {
      const list = await members(alice);
      expect(list.map((m) => m.role)).toEqual(['owner', 'member']);

      await members(bob);
      await http().get(`${base()}/members`).set(auth(carol)).expect(404);
    });

    it('prevents a regular member from managing the household', async () => {
      const owner = (await members(alice)).find((m) => m.role === 'owner');

      await http()
        .post(`${base()}/invitations`)
        .set(auth(bob))
        .send({})
        .expect(403);
      await http().get(`${base()}/invitations`).set(auth(bob)).expect(403);
      await http()
        .patch(base())
        .set(auth(bob))
        .send({ name: 'Hacked' })
        .expect(403);
      await http()
        .delete(`${base()}/members/${owner?.id}`)
        .set(auth(bob))
        .expect(403);
      await http()
        .delete(`${base()}?confirmName=Invites`)
        .set(auth(bob))
        .expect(403);
    });

    it('does not allow a single-use invitation to be used twice', async () => {
      const single = await invite(1);
      await accept(single.token, carol).expect(200);
      await accept(single.token, dave).expect(404);
    });

    it('never exceeds the use limit under concurrent accepts', async () => {
      const users = await Promise.all([
        signUp('e1'),
        signUp('e2'),
        signUp('e3'),
      ]);
      const limited = await invite(2);

      const results = await Promise.all(
        users.map((user) => accept(limited.token, user)),
      );
      expect(results.map((r) => r.status).sort()).toEqual([200, 200, 404]);
    });

    it('stops a revoked invitation from working', async () => {
      const revoked = await invite();
      await http()
        .delete(`${base()}/invitations/${revoked.id}`)
        .set(auth(alice))
        .expect(204);

      await http().get(`/invitations/${revoked.token}`).expect(404);
      await accept(revoked.token, dave).expect(404);
    });

    it('lets the owner remove a member, but not themselves', async () => {
      const list = await members(alice);
      const owner = list.find((m) => m.role === 'owner');
      const removable = list.filter((m) => m.role === 'member');
      const target = removable[removable.length - 1]; // the most recent joiner, so bob stays
      expect(target).toBeDefined();

      await http()
        .delete(`${base()}/members/${target.id}`)
        .set(auth(alice))
        .expect(204);
      await http()
        .delete(`${base()}/members/${owner?.id}`)
        .set(auth(alice))
        .expect(409);
    });

    it('lets a member leave, but not the owner', async () => {
      await http().post(`${base()}/leave`).set(auth(bob)).expect(204);
      await http().get(base()).set(auth(bob)).expect(404);

      await http().post(`${base()}/leave`).set(auth(alice)).expect(409);
    });

    it('requires the exact name to delete a household and removes its invitations', async () => {
      const pending = await invite();

      await http()
        .delete(`${base()}?confirmName=wrong`)
        .set(auth(alice))
        .expect(400);
      const name = await http().get(base()).set(auth(alice));
      const res = await http()
        .delete(`${base()}?confirmName=Invites`)
        .set(auth(alice));

      expect({
        status: res.status,
        body: res.body,
        household: name.body.name,
      }).toEqual({
        status: 204,
        body: {},
        household: 'Invites',
      });

      await http().get(base()).set(auth(alice)).expect(404);
      await http().get(`/invitations/${pending.token}`).expect(404);
    });
  });
});
