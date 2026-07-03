import { Injectable } from "@nestjs/common";
import { BookRepository } from "src/infrastructure/repository/book.repository";

@Injectable()
export class GetBookListingService {
    constructor(
        private readonly repository: BookRepository,
    ) { }

    async handle(offset: number, limit: number, title?: string, genre?: string) {
        const { data, total } = await this.repository.getBookListing(offset, limit, title, genre);

        return {
            data,
            totalDocuments: total,
        };
    }
}
