import { Module } from "@nestjs/common";
import { ReturnBorrowBookController } from "./return-borrow-book.controller";
import { ReturnBorrowBookService } from "./return-borrow-book.handler";
import { BorrowBookRepository } from "src/infrastructure/repository/borrow-book.repository";
import { BookRepository } from "src/infrastructure/repository/book.repository";

@Module({
    imports: [],
    controllers: [ReturnBorrowBookController],
    providers: [ReturnBorrowBookService, BookRepository, BorrowBookRepository],
    exports: [],
})

export class ReturnBorrowBookModule { }