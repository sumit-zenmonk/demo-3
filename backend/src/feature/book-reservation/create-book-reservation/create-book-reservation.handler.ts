import { BadRequestException, Injectable } from "@nestjs/common";
import { CreateBookReservationDto } from "./create-book-reservation.dto";
import { BookReservationRepository } from "src/infrastructure/repository/book-reservation.repository";

@Injectable()
export class CreateBookReservationHandler {
    constructor(
        private readonly bookReservationRepository: BookReservationRepository
    ) { }

    async handle(body: CreateBookReservationDto) {
        const isSameBookReservationExists = await this.bookReservationRepository.findByUserUuidAndBookUuid(body.user_uuid, body.book_uuid);
        if (isSameBookReservationExists) {
            return "Reservation Already Exists";
        }

        await this.bookReservationRepository.createReservation(body);
        return "Added in reservation and automatically assigned when free";
    }
}
