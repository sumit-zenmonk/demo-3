import { Module } from "@nestjs/common";
import { GetCompletedBookListingController } from "./get-completed-book-listing.controller";
import { GetCompletedBookListingService } from "./get-completed-book-listing.handler";
import { BorrowBookRepository } from "src/infrastructure/repository/borrow-book.repository";

@Module({
    imports: [],
    controllers: [GetCompletedBookListingController],
    providers: [GetCompletedBookListingService, BorrowBookRepository],
    exports: [],
})
export class GetCompletedBookListingModule { }
