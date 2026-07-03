import { Module } from "@nestjs/common";
import { GetBorrowBookListingController } from "./get-borrow-book-listing.controller";
import { GetBorrowBookListingService } from "./get-borrow-book-listing.handler";
import { BorrowBookRepository } from "src/infrastructure/repository/borrow-book.repository";

@Module({
    imports: [],
    controllers: [GetBorrowBookListingController],
    providers: [GetBorrowBookListingService, BorrowBookRepository],
    exports: [],
})
export class GetBorrowBookListingModule { }
