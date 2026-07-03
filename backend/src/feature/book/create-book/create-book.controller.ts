import { Body, Controller, Post, Req, UseGuards } from "@nestjs/common";
import { CreateBookDto } from "./create-book.dto";
import { CreateBookHandler } from "./create-book.handler";
import type { Request } from "express";
import { Roles } from "src/infrastructure/guard/role/role.decorator";
import { RolesGuard } from "src/infrastructure/guard/role/role.guard";
import { UserRoleEnum } from "src/domain/user/user.enum";

@UseGuards(RolesGuard)
@Roles(UserRoleEnum.ADMIN)
@Controller()
export class CreateBookController {
    constructor(private readonly createBookHandler: CreateBookHandler) { }

    @Post()
    async createBook(@Req() req: Request, @Body() body: CreateBookDto) {
        await this.createBookHandler.handle(req.user, body);

        return { message: "Book Created Success" }
    }
}
