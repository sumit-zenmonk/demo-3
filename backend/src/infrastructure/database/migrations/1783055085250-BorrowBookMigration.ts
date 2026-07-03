import { MigrationInterface, QueryRunner, Table, TableForeignKey } from "typeorm";

export class BorrowBookMigration1783055085250 implements MigrationInterface {
    name = "BorrowBookMigration1783055085250";

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(
            `CREATE TYPE "public"."borrow_book_status_enum" AS ENUM('pending', 'completed', 'penalty')`
        );

        await queryRunner.createTable(
            new Table({
                name: "borrow_book",
                columns: [
                    { name: "uuid", type: "uuid", isPrimary: true, isGenerated: false, default: "uuid_generate_v4()" },
                    { name: "user_uuid", type: "uuid", isNullable: false },
                    { name: "book_uuid", type: "uuid", isNullable: false },
                    { name: 'penalty', type: 'int', default: 0, },
                    { name: 'due_date', type: 'timestamp', isNullable: false, },
                    { name: 'suspend_date', type: 'timestamp', isNullable: false, },
                    { name: "status", type: "borrow_book_status_enum", default: `'pending'`, isNullable: false },
                    { name: "created_at", type: "timestamp", default: "now()" },
                    { name: "updated_at", type: "timestamp", default: "now()" },
                    { name: "deleted_at", type: "timestamp", isNullable: true },
                ]
            }),
            true
        );

        await queryRunner.createForeignKey(
            "borrow_book",
            new TableForeignKey({
                name: "FK_borrow_book_book",
                columnNames: ["book_uuid"],
                referencedColumnNames: ["uuid"],
                referencedTableName: "book",
                onDelete: "CASCADE"
            })
        );

        await queryRunner.createForeignKey(
            "borrow_book",
            new TableForeignKey({
                name: "FK_borrow_book_user",
                columnNames: ["user_uuid"],
                referencedColumnNames: ["uuid"],
                referencedTableName: "user",
                onDelete: "CASCADE"
            })
        );
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.dropForeignKey("borrow_book", "FK_borrow_book_book");
        await queryRunner.dropForeignKey("borrow_book", "FK_borrow_book_user");
        await queryRunner.dropTable("borrow_book", true);
        await queryRunner.query(`DROP TYPE IF EXISTS "public"."borrow_book_status_enum"`);
    }
}
