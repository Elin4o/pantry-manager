import { MigrationInterface, QueryRunner } from 'typeorm';

export class InitSchema1796648756087 implements MigrationInterface {
  name = 'InitSchema1796648756087';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TABLE "households" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "name" character varying(100) NOT NULL, CONSTRAINT "PK_2b1aef2640717132e9231aac756" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE TYPE "public"."household_members_role_enum" AS ENUM('owner', 'member')`,
    );
    await queryRunner.query(
      `CREATE TABLE "household_members" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "userId" uuid NOT NULL, "householdId" uuid NOT NULL, "role" "public"."household_members_role_enum" NOT NULL DEFAULT 'member', CONSTRAINT "UQ_2bb82c0618a5c53b1c8fb5e06ff" UNIQUE ("userId", "householdId"), CONSTRAINT "PK_198055660706bdbea68909fdb01" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE INDEX "IDX_640db19175e32080e5c6b94b6b" ON "household_members"  ("householdId") `,
    );
    await queryRunner.query(
      `CREATE TABLE "users" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "email" character varying(254) NOT NULL, "passwordHash" character varying NOT NULL, "displayName" character varying(80) NOT NULL, CONSTRAINT "UQ_97672ac88f789774dd47f7c8be3" UNIQUE ("email"), CONSTRAINT "PK_a3ffb1c0c8416b9fc6f907b7433" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE TABLE "refresh_tokens" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "userId" uuid NOT NULL, "tokenHash" character varying NOT NULL, "expiresAt" TIMESTAMP WITH TIME ZONE NOT NULL, CONSTRAINT "PK_7d8bee0204106019488c4c50ffa" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE INDEX "IDX_610102b60fea1455310ccd299d" ON "refresh_tokens"  ("userId") `,
    );
    await queryRunner.query(
      `CREATE TYPE "public"."pantry_items_category_enum" AS ENUM('dairy', 'meat', 'produce', 'bakery', 'dry', 'canned', 'drinks', 'other')`,
    );
    await queryRunner.query(
      `CREATE TYPE "public"."pantry_items_unit_enum" AS ENUM('piece', 'g', 'kg', 'ml', 'l')`,
    );
    await queryRunner.query(
      `CREATE TYPE "public"."pantry_items_packageunit_enum" AS ENUM('piece', 'g', 'kg', 'ml', 'l')`,
    );
    await queryRunner.query(
      `CREATE TYPE "public"."pantry_items_location_enum" AS ENUM('pantry', 'fridge', 'freezer')`,
    );
    await queryRunner.query(
      `CREATE TYPE "public"."pantry_items_status_enum" AS ENUM('active', 'consumed', 'discarded')`,
    );
    await queryRunner.query(
      `CREATE TABLE "pantry_items" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "householdId" uuid NOT NULL, "name" character varying(120) NOT NULL, "category" "public"."pantry_items_category_enum" NOT NULL DEFAULT 'other', "quantity" numeric(10,3) NOT NULL, "unit" "public"."pantry_items_unit_enum" NOT NULL, "packageSize" numeric(10,3), "packageUnit" "public"."pantry_items_packageunit_enum", "location" "public"."pantry_items_location_enum" NOT NULL DEFAULT 'pantry', "expirationDate" date, "status" "public"."pantry_items_status_enum" NOT NULL DEFAULT 'active', "statusChangedAt" TIMESTAMP WITH TIME ZONE, "createdById" uuid, CONSTRAINT "CHK_e5d70628a0c1d7672dce2fb7d8" CHECK ("quantity" >= 0), CONSTRAINT "PK_bb63c18ae1bc99152edd69c4a61" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE INDEX "IDX_eca87d9d9c42b843b1ac5b1aca" ON "pantry_items"  ("householdId", "status", "expirationDate") `,
    );
    await queryRunner.query(
      `CREATE TABLE "shopping_lists" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "householdId" uuid NOT NULL, "name" character varying(100) NOT NULL, CONSTRAINT "PK_9289ace7dd5e768d65290f3f9de" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE INDEX "IDX_9924e299aa59e137cf43e7a4d5" ON "shopping_lists"  ("householdId") `,
    );
    await queryRunner.query(
      `CREATE TYPE "public"."shopping_list_items_unit_enum" AS ENUM('piece', 'g', 'kg', 'ml', 'l')`,
    );
    await queryRunner.query(
      `CREATE TABLE "shopping_list_items" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "shoppingListId" uuid NOT NULL, "name" character varying(120) NOT NULL, "quantity" numeric(10,3) NOT NULL DEFAULT '1', "unit" "public"."shopping_list_items_unit_enum" NOT NULL DEFAULT 'piece', "isCompleted" boolean NOT NULL DEFAULT false, CONSTRAINT "CHK_67dafc2f4f63dc1d9edb5851be" CHECK ("quantity" > 0), CONSTRAINT "PK_043c112c02fdc1c39fbd619fadb" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE INDEX "IDX_268e82a2d60e718cbaf8354a0f" ON "shopping_list_items"  ("shoppingListId") `,
    );
    await queryRunner.query(
      `ALTER TABLE "household_members" ADD CONSTRAINT "FK_020bc38c41448c356b962401833" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "household_members" ADD CONSTRAINT "FK_640db19175e32080e5c6b94b6b5" FOREIGN KEY ("householdId") REFERENCES "households"("id") ON DELETE CASCADE ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "refresh_tokens" ADD CONSTRAINT "FK_610102b60fea1455310ccd299de" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "pantry_items" ADD CONSTRAINT "FK_34e35f345225fc3d6e5b5ae209b" FOREIGN KEY ("householdId") REFERENCES "households"("id") ON DELETE CASCADE ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "pantry_items" ADD CONSTRAINT "FK_c65c20c4e73d9cb35f4bdce4c5c" FOREIGN KEY ("createdById") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "shopping_lists" ADD CONSTRAINT "FK_9924e299aa59e137cf43e7a4d56" FOREIGN KEY ("householdId") REFERENCES "households"("id") ON DELETE CASCADE ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "shopping_list_items" ADD CONSTRAINT "FK_268e82a2d60e718cbaf8354a0f8" FOREIGN KEY ("shoppingListId") REFERENCES "shopping_lists"("id") ON DELETE CASCADE ON UPDATE NO ACTION`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "shopping_list_items" DROP CONSTRAINT "FK_268e82a2d60e718cbaf8354a0f8"`,
    );
    await queryRunner.query(
      `ALTER TABLE "shopping_lists" DROP CONSTRAINT "FK_9924e299aa59e137cf43e7a4d56"`,
    );
    await queryRunner.query(
      `ALTER TABLE "pantry_items" DROP CONSTRAINT "FK_c65c20c4e73d9cb35f4bdce4c5c"`,
    );
    await queryRunner.query(
      `ALTER TABLE "pantry_items" DROP CONSTRAINT "FK_34e35f345225fc3d6e5b5ae209b"`,
    );
    await queryRunner.query(
      `ALTER TABLE "refresh_tokens" DROP CONSTRAINT "FK_610102b60fea1455310ccd299de"`,
    );
    await queryRunner.query(
      `ALTER TABLE "household_members" DROP CONSTRAINT "FK_640db19175e32080e5c6b94b6b5"`,
    );
    await queryRunner.query(
      `ALTER TABLE "household_members" DROP CONSTRAINT "FK_020bc38c41448c356b962401833"`,
    );
    await queryRunner.query(
      `DROP INDEX "public"."IDX_268e82a2d60e718cbaf8354a0f"`,
    );
    await queryRunner.query(`DROP TABLE "shopping_list_items"`);
    await queryRunner.query(
      `DROP TYPE "public"."shopping_list_items_unit_enum"`,
    );
    await queryRunner.query(
      `DROP INDEX "public"."IDX_9924e299aa59e137cf43e7a4d5"`,
    );
    await queryRunner.query(`DROP TABLE "shopping_lists"`);
    await queryRunner.query(
      `DROP INDEX "public"."IDX_eca87d9d9c42b843b1ac5b1aca"`,
    );
    await queryRunner.query(`DROP TABLE "pantry_items"`);
    await queryRunner.query(`DROP TYPE "public"."pantry_items_status_enum"`);
    await queryRunner.query(`DROP TYPE "public"."pantry_items_location_enum"`);
    await queryRunner.query(
      `DROP TYPE "public"."pantry_items_packageunit_enum"`,
    );
    await queryRunner.query(`DROP TYPE "public"."pantry_items_unit_enum"`);
    await queryRunner.query(`DROP TYPE "public"."pantry_items_category_enum"`);
    await queryRunner.query(
      `DROP INDEX "public"."IDX_610102b60fea1455310ccd299d"`,
    );
    await queryRunner.query(`DROP TABLE "refresh_tokens"`);
    await queryRunner.query(`DROP TABLE "users"`);
    await queryRunner.query(
      `DROP INDEX "public"."IDX_640db19175e32080e5c6b94b6b"`,
    );
    await queryRunner.query(`DROP TABLE "household_members"`);
    await queryRunner.query(`DROP TYPE "public"."household_members_role_enum"`);
    await queryRunner.query(`DROP TABLE "households"`);
  }
}
