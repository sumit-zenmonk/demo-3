import { Injectable, Logger } from '@nestjs/common';
import { Cron, CronExpression } from '@nestjs/schedule';
import { BorrowBookStatusEnum } from 'src/domain/borrow-book/borrow-book.enum';
import { BorrowBookRepository } from 'src/infrastructure/repository/borrow-book.repository';
import { UserRepository } from 'src/infrastructure/repository/user.repository';
import { isFutureDate } from 'src/infrastructure/utils/date';
import { runOnTransactionCommit, Transactional } from 'typeorm-transactional';

@Injectable()
export class BorrowBookPeriodExhaustedCronService {
    constructor(
        private readonly userRepository: UserRepository,
        private readonly borrowBookRepository: BorrowBookRepository,
    ) { }

    private readonly logger = new Logger(BorrowBookPeriodExhaustedCronService.name);

    @Cron(process.env.BORROW_BOOK_PERIOD_CRON_TIMER || CronExpression.EVERY_5_SECONDS)
    @Transactional({
        connectionName: process.env.DB_POSTGRES_HOST || 'database',
    })
    async handleCron() {
        const max_period = Number(process.env.MAX_BORROW_BOOK_DUE_PERIOD || 7);

        // fecth top pending enteries
        const pendingEntries = await this.borrowBookRepository.findTopPendingExhaustedBorrowBookMaxPeriod();
        if (!pendingEntries.length) {
            this.logger.verbose(`No entry Found`);
            return;
        }

        await Promise.all(
            pendingEntries.map(async (entry) => {
                try {
                    await this.borrowBookRepository.updateStatus(entry.uuid, BorrowBookStatusEnum.PENALTY);

                    entry.penalty += Number(process.env.MAX_PENALTY_PER_DAY) || 20;
                    await this.borrowBookRepository.saveBorrowBook(entry);

                    if (!isFutureDate(entry.suspend_date)) {
                        await this.userRepository.update({ uuid: entry.user_uuid }, { is_borrowing_suspended: true });
                    }

                    this.logger.verbose(`Success to penalty status of borrow-book: ${entry.uuid} over ${max_period} days`);
                    runOnTransactionCommit(async () => {
                    })
                } catch (error) {
                    this.logger.error(`Failed to penalty status of borrow-book: ${entry.uuid} over ${max_period} days`);
                }
            }),
        );
    }
}