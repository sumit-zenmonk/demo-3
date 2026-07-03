import { Body, Controller, Param, Patch, Req, UseGuards } from "@nestjs/common";
import { ReturnBorrowBookService } from "./return-borrow-book.handler";
import type { Request } from "express";
import { Roles } from "src/infrastructure/guard/role/role.decorator";
import { RolesGuard } from "src/infrastructure/guard/role/role.guard";
import { UserRoleEnum } from "src/domain/user/user.enum";

@UseGuards(RolesGuard)
@Roles(UserRoleEnum.USER)
@Controller('/return')
export class ReturnBorrowBookController {
    constructor(private readonly returnBorrowBookService: ReturnBorrowBookService) { }

    @Patch('/:uuid')
    async returnBorrowBook(@Req() req: Request, @Param('uuid') uuid: string) {
        await this.returnBorrowBookService.handle(req, uuid);

        return {
            message: "Book Returned Success"
        }
    }
}