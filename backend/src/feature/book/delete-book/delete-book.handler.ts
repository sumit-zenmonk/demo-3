import { BadRequestException, Injectable } from "@nestjs/common";
import type { Request } from "express";
import { BookRepository } from "src/infrastructure/repository/book.repository";

@Injectable()
export class DeleteBookService {
    constructor(
        private readonly bookRepository: BookRepository,
    ) { }

    async handle(req: Request, uuid: string) {
        const isBookExists = await this.bookRepository.findByUuid(uuid);
        if (!isBookExists) {
            throw new BadRequestException("Book Not Found");
        }

        await this.bookRepository.updateBookUnavailable(uuid, true);
        return;
    }
}