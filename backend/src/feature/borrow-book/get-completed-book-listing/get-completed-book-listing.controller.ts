import { Controller, Get, Query, Req } from "@nestjs/common";
import { GetCompletedBookListingService } from "./get-completed-book-listing.handler";
import type { Request } from "express";

@Controller()
export class GetCompletedBookListingController {
    constructor(private readonly getCompletedBookListingService: GetCompletedBookListingService) { }

    @Get()
    async getBooks(
        @Req() req: Request,
        @Query('limit') limit?: number,
        @Query('offset') offset?: number,
    ) {
        const curr_limit = limit ?? Number(process.env.page_limit) ?? 10;
        const curr_offset = offset ?? Number(process.env.page_offset) ?? 0;

        const { data, totalDocuments } = await this.getCompletedBookListingService.handle(req.user,curr_offset, curr_limit);

        return {
            message: "Borrow Books Fetched Successfully",
            data,
            limit: curr_limit,
            offset: curr_offset,
            totalDocuments,
        };
    }
}
