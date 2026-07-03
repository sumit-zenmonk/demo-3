import { Global, Module } from '@nestjs/common';
import { BorrowBookPeriodExhaustedCronService } from './borrow-book-period-exhausted/borrow-book-period-exhausted.cron';
import { BorrowBookRepository } from '../repository/borrow-book.repository';
import { DeleteUnavailableNonBorrowersCronService } from './delete-unavailable-book-non-borrowers/delete-unavailable-book-non-borrowers.cron';
import { BookRepository } from '../repository/book.repository';
import { BookReservationToBorrowersCronService } from './book-reservation-to-borrowers/book-reservation-to-borrowers.cron';
import { BookReservationRepository } from '../repository/book-reservation.repository';
import { UserRepository } from '../repository/user.repository';

@Global()
@Module({
    providers: [
        BorrowBookPeriodExhaustedCronService,
        DeleteUnavailableNonBorrowersCronService,
        BookReservationToBorrowersCronService,
        BookRepository,
        BorrowBookRepository,
        BookReservationRepository,
        UserRepository,
    ],
    exports: [],
})

export class CronModule { }