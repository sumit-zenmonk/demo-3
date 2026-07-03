import { Body, Controller, Post, Req, UseGuards } from "@nestjs/common";
import { CreateBorrowBookDto } from "./create-borrow-book.dto";
import { CreateBorrowBookHandler } from "./create-borrow-book.handler";
import type { Request } from "express";
import { Roles } from "src/infrastructure/guard/role/role.decorator";
import { RolesGuard } from "src/infrastructure/guard/role/role.guard";
import { UserRoleEnum } from "src/domain/user/user.enum";

@UseGuards(RolesGuard)
@Roles(UserRoleEnum.USER)
@Controller()
export class CreateBorrowBookController {
    constructor(private readonly createBorrowBookHandler: CreateBorrowBookHandler) { }

    @Post()
    async createBorrowBook(@Req() req: Request, @Body() body: CreateBorrowBookDto) {
        const message = await this.createBorrowBookHandler.handle(req.user, body);

        return { message: message || "Borrow Book Created Success" }
    }
}
