import { Module } from "@nestjs/common";
import { DeleteBookController } from "./delete-book.controller";
import { DeleteBookService } from "./delete-book.handler";
import { BookRepository } from "src/infrastructure/repository/book.repository";

@Module({
    imports: [],
    controllers: [DeleteBookController],
    providers: [DeleteBookService, BookRepository],
    exports: [],
})

export class DeleteBookModule { }