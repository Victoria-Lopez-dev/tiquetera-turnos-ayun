import { MigrationInterface, QueryRunner } from 'typeorm';
import * as bcrypt from 'bcrypt';
export class MigrationTest1769441908068 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    // Hasheamos la contraseña antes de insertarla:
    const passwordHash = await bcrypt.hash('aaBB33##', 10);

    await queryRunner.query(
      `
				INSERT INTO "users" ("name", "email", "password", "address", "phone", "country", "city", "isAdmin") 
				VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
			`,
      [
        'TestUser',
        'testuser@mail.com',
        passwordHash,
        'Demo 1234',
        5556666,
        'Demo',
        'Demo',
        false,
      ],
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DELETE FROM "users" WHERE "email" = $1`, [
      'testuser@mail.com',
    ]);
  }
}
