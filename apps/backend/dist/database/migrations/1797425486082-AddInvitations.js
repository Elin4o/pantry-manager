"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AddInvitations1797425486082 = void 0;
class AddInvitations1797425486082 {
    name = 'AddInvitations1797425486082';
    async up(queryRunner) {
        await queryRunner.query(`CREATE TABLE "invitations" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "householdId" uuid NOT NULL, "createdById" uuid, "tokenHash" character varying NOT NULL, "maxUses" integer NOT NULL DEFAULT '5', "usedCount" integer NOT NULL DEFAULT '0', "expiresAt" TIMESTAMP WITH TIME ZONE NOT NULL, "revokedAt" TIMESTAMP WITH TIME ZONE, CONSTRAINT "CHK_f8f5f4d9f23430f03f90873213" CHECK ("usedCount" >= 0 AND "usedCount" <= "maxUses"), CONSTRAINT "CHK_a874867157ef57cc4af71691f6" CHECK ("maxUses" >= 1), CONSTRAINT "PK_5dec98cfdfd562e4ad3648bbb07" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE INDEX "IDX_28f304a66c482c0c9048ccc46c" ON "invitations"  ("householdId") `);
        await queryRunner.query(`CREATE UNIQUE INDEX "IDX_a6eb6f2543de8a5a4c148b32a1" ON "invitations"  ("tokenHash") `);
        await queryRunner.query(`ALTER TABLE "invitations" ADD CONSTRAINT "FK_28f304a66c482c0c9048ccc46c5" FOREIGN KEY ("householdId") REFERENCES "households"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "invitations" ADD CONSTRAINT "FK_d5bc6e2af606d5aaaa4ef4e6be5" FOREIGN KEY ("createdById") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE NO ACTION`);
    }
    async down(queryRunner) {
        await queryRunner.query(`ALTER TABLE "invitations" DROP CONSTRAINT "FK_d5bc6e2af606d5aaaa4ef4e6be5"`);
        await queryRunner.query(`ALTER TABLE "invitations" DROP CONSTRAINT "FK_28f304a66c482c0c9048ccc46c5"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_a6eb6f2543de8a5a4c148b32a1"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_28f304a66c482c0c9048ccc46c"`);
        await queryRunner.query(`DROP TABLE "invitations"`);
    }
}
exports.AddInvitations1797425486082 = AddInvitations1797425486082;
//# sourceMappingURL=1797425486082-AddInvitations.js.map