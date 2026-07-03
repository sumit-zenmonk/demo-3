import { Module } from "@nestjs/common";
import { CreateBookController } from "./create-book.controller";
import { CreateBookHandler } from "./create-book.handler";
import { BookRepository } from "src/infrastructure/repository/book.repository";
import { BookGenreRepository } from "src/infrastructure/repository/book-genre.repository";

@Module({
    imports: [],
    controllers: [CreateBookController],
    providers: [CreateBookHandler, BookRepository, BookGenreRepository],
    exports: [CreateBookModule],
})
export class CreateBookModule { }
