import { Module } from "@nestjs/common";
import { CreateBorrowBookController } from "./create-borrow-book.controller";
import { CreateBorrowBookHandler } from "./create-borrow-book.handler";
import { BookRepository } from "src/infrastructure/repository/book.repository";
import { BorrowBookRepository } from "src/infrastructure/repository/borrow-book.repository";
import { BookReservationRepository } from "src/infrastructure/repository/book-reservation.repository";
import { CreateBookReservationHandler } from "src/feature/book-reservation/create-book-reservation/create-book-reservation.handler";

@Module({
    imports: [],
    controllers: [CreateBorrowBookController],
    providers: [
        CreateBorrowBookHandler,
        BookRepository,
        BorrowBookRepository,
        CreateBookReservationHandler,
        BookReservationRepository,
    ],
    exports: [CreateBorrowBookModule],
})
export class CreateBorrowBookModule { }
