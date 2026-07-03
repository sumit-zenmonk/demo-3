import { Injectable } from "@nestjs/common";
import { BookEntity } from "src/domain/book/book.entity";
import { BorrowBookStatusEnum } from "src/domain/borrow-book/borrow-book.enum";
import { DataSource, Not, Raw, Repository } from "typeorm";

@Injectable()
export class BookRepository extends Repository<BookEntity> {
    constructor(private readonly dataSource: DataSource) {
        super(BookEntity, dataSource.createEntityManager());
    }

    async createBook(body: Partial<BookEntity>) {
        const book = this.create(body);
        return await this.save(book);
    }

    async saveBook(book: BookEntity) {
        return await this.save(book);
    }

    async findByUuid(uuid: string) {
        const book = await this.findOne({
            where: {
                uuid: uuid,
                is_unavailable: false
            }
        });
        return book;
    }

    async updateBook(book_uuid: string, author_uuid: string, body: Partial<BookEntity>) {
        return await this.update(
            {
                uuid: book_uuid,
                author_uuid: author_uuid
            },
            { ...body }
        );
    }

    async findByUuidAndAuthorUuid(uuid: string, author_uuid: string) {
        const book = await this.findOne({
            where: {
                uuid: uuid,
                author_uuid: author_uuid,
                is_unavailable: false
            }
        });
        return book;
    }

    async findByTitleAndGenreByUser(user_uuid: string, title: string, genre_title: string) {
        const user = await this.findOne({
            where: {
                author_uuid: user_uuid,
                title: title,
                genre: {
                    title: genre_title
                },
                is_unavailable: false
            },
            relations: {
                genre: true
            }
        });

        return user;
    }

    async getBookListing(offset: number, limit: number, title?: string, genre?: string) {
        const whereClause: any = [];

        if (title) {
            whereClause.push({ title: title });
        }
        if (genre) {
            whereClause.push({ genre: { title: genre } });
        }
        whereClause.push({ is_unavailable: false });

        const [data, total] = await this.findAndCount({
            where: whereClause,
            relations: {
                author: true,
                genre: true
            },
            order: {
                created_at: "DESC",
            },
            skip: offset,
            take: limit,
        });

        return { data, total };
    }

    async deleteBook(uuid: string) {
        await this.softDelete(uuid);
        return;
    }

    async updateBookUnavailable(uuid: string, is_unavailable: boolean) {
        return await this.update(
            {
                uuid: uuid
            },
            {
                is_unavailable: is_unavailable
            }
        )
    }

    async findTopPendingUnavailableBookWithNonBorrowers() {
        const pending_enteries_limit = Number(process.env.PENDING_ENTERIES_LIMIT || 10);

        const entries = await this.find({
            where: {
                is_unavailable: true,
                uuid: Not(Raw((alias) => `
                    EXISTS (
                    SELECT 1 FROM borrow_book b 
                    WHERE b.book_uuid = ${alias} 
                    AND b.status = '${BorrowBookStatusEnum.PENDING}'
                    AND b.deleted_at IS NULL
                    )
                `))
            },
            relations: {
                borrowed_users: true
            },
            order: {
                created_at: "ASC",
            },
            take: pending_enteries_limit
        });

        return entries;
    }

}