import { Module } from "@nestjs/common";
import { GetBookListingController } from "./get-book-listing.controller";
import { GetBookListingService } from "./get-book-listing.handler";
import { BookRepository } from "src/infrastructure/repository/book.repository";

@Module({
    imports: [],
    controllers: [GetBookListingController],
    providers: [GetBookListingService, BookRepository],
    exports: [],
})
export class GetBookListingModule { }
