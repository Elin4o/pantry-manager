import { INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import { AppModule } from '../src/app.module';
import { configureApp } from '../src/app.setup';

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
    const moduleRef = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();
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
});
