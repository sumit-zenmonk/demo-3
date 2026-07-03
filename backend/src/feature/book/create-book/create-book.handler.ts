import { BadRequestException, Injectable } from "@nestjs/common";
import { CreateBookDto } from "./create-book.dto";
import { BookRepository } from "src/infrastructure/repository/book.repository";
import { UserEntity } from "src/domain/user/user.entity";
import { BookGenreRepository } from "src/infrastructure/repository/book-genre.repository";

@Injectable()
export class CreateBookHandler {
    constructor(
        private readonly bookGenreRepository: BookGenreRepository,
        private readonly bookRepository: BookRepository,
    ) { }

    async handle(user: UserEntity, body: CreateBookDto) {
        const isSameBookWithSameGenreExists = await this.bookRepository.findByTitleAndGenreByUser(user.uuid, body.title, body.genre);
        if (isSameBookWithSameGenreExists) {
            throw new BadRequestException("Same Name and Genre Book Exists");
        }

        let isGenreExists = await this.bookGenreRepository.findByTitle(body.genre);
        if (!isGenreExists) {
            isGenreExists = await this.bookGenreRepository.createGenre({ title: body.genre });
        }

        await this.bookRepository.createBook({
            author_uuid: user.uuid,
            genre_uuid: isGenreExists?.uuid,
            title: body.title,
            cover_image: body.cover_image,
            total_available_copies: body.total_available_copies,
        });
        return;
    }
}
