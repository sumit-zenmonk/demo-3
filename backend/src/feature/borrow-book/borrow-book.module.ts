import { Module } from "@nestjs/common";
import { RouterModule } from "@nestjs/core";
import { CreateBorrowBookModule } from "./create-borrow-book/create-borrow-book.module";
import { GetBorrowBookListingModule } from "./get-borrow-book-listing/get-borrow-book-listing.module";
import { ReturnBorrowBookModule } from "./return-borrow-book/return-borrow-book.module";
import { GetCompletedBookListingModule } from "./get-completed-book-listing/get-completed-book-listing.module";

@Module({
    imports: [
        CreateBorrowBookModule,
        GetBorrowBookListingModule,
        GetCompletedBookListingModule,
        ReturnBorrowBookModule,
        RouterModule.register([
            {
                path: 'borrow/book',

                children: [
                    { path: '', module: CreateBorrowBookModule },
                    { path: '', module: GetBorrowBookListingModule },
                    { path: 'completed', module: GetCompletedBookListingModule },
                    { path: '', module: ReturnBorrowBookModule },
                ],
            },
        ]),
    ],
    controllers: [],
    providers: [],
    exports: [],
})
export class BorrowBookModule { }