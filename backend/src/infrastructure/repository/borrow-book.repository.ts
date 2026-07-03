import { Injectable } from "@nestjs/common";
import { BorrowBookEntity } from "src/domain/borrow-book/borrow-book.entity";
import { BorrowBookStatusEnum } from "src/domain/borrow-book/borrow-book.enum";
import { DataSource, Raw, Repository } from "typeorm";

@Injectable()
export class BorrowBookRepository extends Repository<BorrowBookEntity> {
    constructor(private readonly dataSource: DataSource) {
        super(BorrowBookEntity, dataSource.createEntityManager());
    }

    async createBorrowBookUser(body: Partial<BorrowBookEntity>) {
        const borrow_book = this.create(body);
        return await this.save(borrow_book);
    }

    async saveBorrowBook(borrow_book: BorrowBookEntity) {
        return await this.save(borrow_book);
    }

    async findByUuid(uuid: string) {
        const borrow_book = await this.findOne({
            where: {
                uuid: uuid
            }
        });
        return borrow_book;
    }

    async findByUserUuid(uuid: string, status: BorrowBookStatusEnum) {
        const borrow_books = await this.find({
            where: {
                user_uuid: uuid,
                status: status,
            },
            order: {
                created_at: "DESC",
            },
        });
        return borrow_books;
    }

    async findByUserUuidAndBookUuid(book_uuid: string, user_uuid: string, status: BorrowBookStatusEnum) {
        const borrow_book = await this.findOne({
            where: {
                book_uuid: book_uuid,
                user_uuid: user_uuid,
                status: status
            }
        });
        return borrow_book;
    }

    async deleteBorrowBookUser(uuid: string) {
        await this.softDelete(uuid);
        return;
    }

    async updateStatus(uuid: string, status: BorrowBookStatusEnum) {
        return await this.update(
            {
                uuid: uuid
            },
            {
                status: status
            }
        )
    }

    async getBookListing(user_uuid: string, status: BorrowBookStatusEnum, offset: number, limit: number) {
        const [data, total] = await this.findAndCount({
            where: {
                user_uuid: user_uuid,
                status: status,
            },
            order: {
                created_at: "DESC",
            },
            skip: offset,
            take: limit,
        });

        return { data, total };
    }

    async findTopPendingExhaustedBorrowBookMaxPeriod() {
        const pending_enteries_limit = Number(process.env.PENDING_ENTERIES_LIMIT || 10);

        const entries = await this.find({
            where: {
                status: BorrowBookStatusEnum.PENDING,
                due_date: Raw((alias) => `${alias} + (${0} || ' day')::INTERVAL < CURRENT_DATE`)
            },
            order: {
                created_at: "ASC",
            },
            take: pending_enteries_limit
        });

        return entries;
    }
}