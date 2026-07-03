import { Injectable, Logger } from '@nestjs/common';
import { Cron, CronExpression } from '@nestjs/schedule';
import { BookReservationRepository } from 'src/infrastructure/repository/book-reservation.repository';
import { BookRepository } from 'src/infrastructure/repository/book.repository';
import { BorrowBookRepository } from 'src/infrastructure/repository/borrow-book.repository';
import { runOnTransactionCommit, Transactional } from 'typeorm-transactional';

@Injectable()
export class BookReservationToBorrowersCronService {
    constructor(
        private readonly bookRepository: BookRepository,
        private readonly borrowBookRepository: BorrowBookRepository,
        private readonly bookReservationRepository: BookReservationRepository,
    ) { }

    private readonly logger = new Logger(BookReservationToBorrowersCronService.name);

    @Cron(process.env.BORROW_BOOK_PERIOD_CRON_TIMER || CronExpression.EVERY_5_SECONDS)
    @Transactional({
        connectionName: process.env.DB_POSTGRES_HOST || 'database',
    })
    async handleCron() {
        // fecth top pending enteries
        const pendingEntries = await this.bookReservationRepository.findTopPendingReservations();
        if (!pendingEntries.length) {
            this.logger.verbose(`No entry Found`);
            return;
        }

        await Promise.all(
            pendingEntries.map(async (entry) => {
                try {
                    const isBookExists = await this.bookRepository.findByUuid(entry.book_uuid);
                    if (!isBookExists) {
                        this.logger.verbose(`Book Not Found: ${entry.uuid}`);
                        return;
                    }
                    if (isBookExists.total_available_copies >= 0) {
                        this.logger.verbose(`Book copies not available: ${entry.uuid}`);
                        return;
                    }
                    if (!isBookExists.is_unavailable) {
                        this.logger.verbose(`Book are unavailable not available: ${entry.uuid}`);

                        await this.bookReservationRepository.deleteBookReservation(entry.uuid);
                        return;
                    }

                    await this.borrowBookRepository.createBorrowBookUser(
                        {
                            book_uuid: entry.book_uuid,
                            user_uuid: entry.user_uuid
                        }
                    );
                    await this.bookReservationRepository.deleteBookReservation(entry.uuid);

                    runOnTransactionCommit(async () => {
                        this.logger.verbose(`tried to convert reservation to borrower: ${entry.uuid}`);
                    })
                } catch (error) {
                    this.logger.error(`Failed to convert reservation to borrower: ${entry.uuid}`);
                }
            }),
        );
    }
}