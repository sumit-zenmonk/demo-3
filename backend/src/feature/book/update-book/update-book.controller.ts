import { Body, Controller, Param, Patch, Post, Req, UseGuards } from "@nestjs/common";
import { UpdateBookDto } from "./update-book.dto";
import { UpdateBookHandler } from "./update-book.handler";
import type { Request } from "express";
import { Roles } from "src/infrastructure/guard/role/role.decorator";
import { RolesGuard } from "src/infrastructure/guard/role/role.guard";
import { UserRoleEnum } from "src/domain/user/user.enum";

@UseGuards(RolesGuard)
@Roles(UserRoleEnum.ADMIN)
@Controller()
export class UpdateBookController {
    constructor(private readonly updateBookHandler: UpdateBookHandler) { }

    @Patch('/:book_uuid')
    async updateBook(@Req() req: Request, @Body() body: UpdateBookDto, @Param('book_uuid') book_uuid: string) {
        await this.updateBookHandler.handle(req.user, body, book_uuid);

        return { message: "Book updated Success" }
    }
}
