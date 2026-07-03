import { BadRequestException, Injectable } from "@nestjs/common";
import { CreateBorrowBookDto } from "./create-borrow-book.dto";
import { BookRepository } from "src/infrastructure/repository/book.repository";
import { UserEntity } from "src/domain/user/user.entity";
import { BorrowBookRepository } from "src/infrastructure/repository/borrow-book.repository";
import { BorrowBookStatusEnum } from "src/domain/borrow-book/borrow-book.enum";
import { CreateBookReservationHandler } from "src/feature/book-reservation/create-book-reservation/create-book-reservation.handler";

@Injectable()
export class CreateBorrowBookHandler {
    constructor(
        private readonly bookRepository: BookRepository,
        private readonly borrowBookRepository: BorrowBookRepository,
        private readonly createBookReservationHandler: CreateBookReservationHandler,
    ) { }

    async handle(user: UserEntity, body: CreateBorrowBookDto) {
        if (user.is_borrowing_suspended) {
            throw new BadRequestException("Borrowing Account Suspended");
        }

        const isBookExists = await this.bookRepository.findByUuid(body.book_uuid);
        if (!isBookExists) {
            throw new BadRequestException("Book Not Found");
        }

        if (isBookExists.total_available_copies <= 0) {
            if (isBookExists.is_unavailable) {
                return "Borrow Book Deleted By Admin";
            }
            return await this.createBookReservationHandler.handle({ book_uuid: body.book_uuid, user_uuid: user.uuid });
        }

        const isSameBookBorrowedExists = await this.borrowBookRepository.findByUserUuidAndBookUuid(body.book_uuid, user.uuid, BorrowBookStatusEnum.PENDING);
        if (isSameBookBorrowedExists) {
            throw new BadRequestException("Already Have this book");
        }

        const user_borrowed_books = await this.borrowBookRepository.findByUserUuid(user.uuid, BorrowBookStatusEnum.PENDING);
        if (user_borrowed_books.length >= Number(process.env.MAX_BORROW_BOOK_LIMIT_PER_USER || 3)) {
            throw new BadRequestException("Only 3 books borrowed at a time");
        }

        await this.borrowBookRepository.createBorrowBookUser({ ...body, user_uuid: user.uuid });

        isBookExists.total_available_copies -= 1;
        await this.bookRepository.saveBook(isBookExists);
        return;
    }
}
