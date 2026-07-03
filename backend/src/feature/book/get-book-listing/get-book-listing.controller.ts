import { Controller, Get, Query } from "@nestjs/common";
import { GetBookListingService } from "./get-book-listing.handler";

@Controller()
export class GetBookListingController {
    constructor(private readonly getBookListingService: GetBookListingService) { }

    @Get()
    async getBookListing(
        @Query('limit') limit?: number,
        @Query('offset') offset?: number,
        @Query('title') title?: string,
        @Query('genre') genre?: string
    ) {
        const curr_limit = limit ?? Number(process.env.page_limit) ?? 10;
        const curr_offset = offset ?? Number(process.env.page_offset) ?? 0;

        const { data, totalDocuments } = await this.getBookListingService.handle(curr_offset, curr_limit, title, genre);

        return {
            message: "Books Fetched Successfully",
            data,
            limit: curr_limit,
            offset: curr_offset,
            totalDocuments,
        };
    }
}
