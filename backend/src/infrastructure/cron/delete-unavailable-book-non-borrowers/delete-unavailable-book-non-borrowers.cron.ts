import { Injectable, Logger } from '@nestjs/common';
import { Cron, CronExpression } from '@nestjs/schedule';
import { BookRepository } from 'src/infrastructure/repository/book.repository';
import { runOnTransactionCommit, Transactional } from 'typeorm-transactional';

@Injectable()
export class DeleteUnavailableNonBorrowersCronService {
    constructor(
        private readonly repository: BookRepository
    ) { }

    private readonly logger = new Logger(DeleteUnavailableNonBorrowersCronService.name,);

    @Cron(process.env.BORROW_BOOK_PERIOD_CRON_TIMER || CronExpression.EVERY_5_SECONDS)
    @Transactional({
        connectionName: process.env.DB_POSTGRES_HOST || 'database',
    })
    async handleCron() {
        // fecth top pending enteries
        const pendingEntries = await this.repository.findTopPendingUnavailableBookWithNonBorrowers();
        if (!pendingEntries.length) {
            this.logger.verbose(`No entry Found`);
            return;
        }

        await Promise.all(
            pendingEntries.map(async (entry) => {
                try {
                    await this.repository.deleteBook(entry.uuid);

                    runOnTransactionCommit(async () => {
                        this.logger.verbose(`Success to delete book of no longer available and non borrowers: ${entry.uuid}`);
                    })
                } catch (error) {
                    this.logger.error(`Failed to delete book of no longer available and non borrowers: ${entry.uuid}`);
                }
            }),
        );
    }
}