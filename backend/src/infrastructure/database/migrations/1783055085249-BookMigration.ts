import { MigrationInterface, QueryRunner, Table, TableForeignKey } from "typeorm";

export class BookMigration1783055085249 implements MigrationInterface {
    name = "BookMigration1783055085249";

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.createTable(
            new Table({
                name: "book",
                columns: [
                    { name: "uuid", type: "uuid", isPrimary: true, isGenerated: false, default: "uuid_generate_v4()" },
                    { name: "title", type: "varchar", isNullable: false },
                    { name: "author_uuid", type: "uuid", isNullable: false },
                    { name: "genre_uuid", type: "uuid", isNullable: false },
                    { name: "is_unavailable", type: "bool", default: false },
                    { name: "total_available_copies", type: "int", default: 0, isNullable: false },
                    { name: "cover_image", type: "varchar", isNullable: true },
                    { name: "created_at", type: "timestamp", default: "now()" },
                    { name: "updated_at", type: "timestamp", default: "now()" },
                    { name: "deleted_at", type: "timestamp", isNullable: true },
                ]
            }),
            true
        );

        await queryRunner.createForeignKey(
            "book",
            new TableForeignKey({
                name: "FK_book_author_user",
                columnNames: ["author_uuid"],
                referencedColumnNames: ["uuid"],
                referencedTableName: "user",
                onDelete: "CASCADE"
            })
        );

        await queryRunner.createForeignKey(
            "book",
            new TableForeignKey({
                name: "FK_book_genre",
                columnNames: ["genre_uuid"],
                referencedColumnNames: ["uuid"],
                referencedTableName: "book_genre",
                onDelete: "CASCADE"
            })
        );
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.dropForeignKey("book", "FK_book_author_user");
        await queryRunner.dropForeignKey("book", "FK_book_genre");
        await queryRunner.dropTable("book", true);
    }
}
