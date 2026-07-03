import { Module } from "@nestjs/common";
import { RouterModule } from "@nestjs/core";
import { CreateBookModule } from "./create-book/create-book.module";
import { GetBookListingModule } from "./get-book-listing/get-book-listing.module";
import { DeleteBookModule } from "./delete-book/delete-book.module";
import { UpdateBookModule } from "./update-book/update-book.module";

@Module({
    imports: [
        CreateBookModule,
        GetBookListingModule,
        DeleteBookModule,
        UpdateBookModule,
        RouterModule.register([
            {
                path: 'book',

                children: [
                    { path: '', module: CreateBookModule },
                    { path: '', module: GetBookListingModule },
                    { path: '', module: DeleteBookModule },
                    { path: '', module: UpdateBookModule },
                ],
            },
        ]),
    ],
    controllers: [],
    providers: [],
    exports: [],
})
export class BookModule { }