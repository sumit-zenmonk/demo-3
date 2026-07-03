import { Injectable } from "@nestjs/common";
import { BorrowBookStatusEnum } from "src/domain/borrow-book/borrow-book.enum";
import { UserEntity } from "src/domain/user/user.entity";
import { BorrowBookRepository } from "src/infrastructure/repository/borrow-book.repository";

@Injectable()
export class GetCompletedBookListingService {
    constructor(
        private readonly repository: BorrowBookRepository,
    ) { }

    async handle(user: UserEntity, offset: number, limit: number) {
        const { data, total } = await this.repository.getBookListing(user.uuid, BorrowBookStatusEnum.COMPLETED, offset, limit);

        return {
            data,
            totalDocuments: total,
        };
    }
}
