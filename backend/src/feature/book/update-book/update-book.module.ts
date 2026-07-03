import { Module } from "@nestjs/common";
import { UpdateBookController } from "./update-book.controller";
import { UpdateBookHandler } from "./update-book.handler";
import { BookRepository } from "src/infrastructure/repository/book.repository";
import { BookGenreRepository } from "src/infrastructure/repository/book-genre.repository";

@Module({
    imports: [],
    controllers: [UpdateBookController],
    providers: [UpdateBookHandler, BookRepository, BookGenreRepository],
    exports: [UpdateBookModule],
})
export class UpdateBookModule { }
