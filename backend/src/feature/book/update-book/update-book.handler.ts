import { BadRequestException, Injectable } from "@nestjs/common";
import { UpdateBookDto } from "./update-book.dto";
import { BookRepository } from "src/infrastructure/repository/book.repository";
import { UserEntity } from "src/domain/user/user.entity";
import { BookGenreRepository } from "src/infrastructure/repository/book-genre.repository";

@Injectable()
export class UpdateBookHandler {
    constructor(
        private readonly bookRepository: BookRepository,
        private readonly bookGenreRepository: BookGenreRepository,
    ) { }

    async handle(user: UserEntity, body: UpdateBookDto, book_uuid: string) {
        const isBookExists = await this.bookRepository.findByUuidAndAuthorUuid(book_uuid, user.uuid);
        if (!isBookExists) {
            throw new BadRequestException("Your Book Not Exists");
        }

        let isGenreExists = await this.bookGenreRepository.findByTitle(body.genre);
        if (!isGenreExists) {
            isGenreExists = await this.bookGenreRepository.createGenre({ title: body.genre });
        }

        await this.bookRepository.updateBook(
            book_uuid,
            user.uuid,
            {
                author_uuid: user.uuid,
                genre_uuid: isGenreExists?.uuid,
                title: body.title,
                cover_image: body.cover_image,
                total_available_copies: body.total_available_copies,
            }
        );
        return;
    }
}
