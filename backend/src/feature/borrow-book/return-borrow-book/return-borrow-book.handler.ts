import { BadRequestException, Injectable } from "@nestjs/common";
import type { Request } from "express";
import { BorrowBookStatusEnum } from "src/domain/borrow-book/borrow-book.enum";
import { BookRepository } from "src/infrastructure/repository/book.repository";
import { BorrowBookRepository } from "src/infrastructure/repository/borrow-book.repository";

@Injectable()
export class ReturnBorrowBookService {
    constructor(
        private readonly bookRepository: BookRepository,
        private readonly borrowBookRepository: BorrowBookRepository,
    ) { }

    async handle(req: Request, uuid: string) {
        const isBorrowBookExists = await this.borrowBookRepository.findByUuid(uuid);
        if (!isBorrowBookExists) {
            throw new BadRequestException("Borrow Book Not Found");
        }

        const isBookExists = await this.bookRepository.findByUuid(isBorrowBookExists.book_uuid);
        if (!isBookExists) {
            throw new BadRequestException("Book Not Found");
        }

        await this.borrowBookRepository.updateStatus(uuid, BorrowBookStatusEnum.COMPLETED);

        isBookExists.total_available_copies += 1;
        await this.bookRepository.saveBook(isBookExists);
        return;
    }
}