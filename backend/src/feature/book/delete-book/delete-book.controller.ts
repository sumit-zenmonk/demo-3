import { Body, Controller, Delete, Param, Req, UseGuards } from "@nestjs/common";
import { DeleteBookService } from "./delete-book.handler";
import type { Request } from "express";
import { Roles } from "src/infrastructure/guard/role/role.decorator";
import { RolesGuard } from "src/infrastructure/guard/role/role.guard";
import { UserRoleEnum } from "src/domain/user/user.enum";

@UseGuards(RolesGuard)
@Roles(UserRoleEnum.ADMIN)
@Controller()
export class DeleteBookController {
    constructor(private readonly deleteBookService: DeleteBookService) { }

    @Delete('/:uuid')
    async deleteBook(@Req() req: Request, @Param('uuid') uuid: string) {
        await this.deleteBookService.handle(req, uuid);

        return {
            message: "Book Deleted Success"
        }
    }
}