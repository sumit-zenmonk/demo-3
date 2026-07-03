import { Injectable } from "@nestjs/common";
import { BookReservationEntity } from "src/domain/book-reservation/book-reservation.entity";
import { DataSource, Not, Repository } from "typeorm";

@Injectable()
export class BookReservationRepository extends Repository<BookReservationEntity> {
    constructor(private readonly dataSource: DataSource) {
        super(BookReservationEntity, dataSource.createEntityManager());
    }

    async createReservation(body: Partial<BookReservationEntity>) {
        const reservation = this.create(body);
        return await this.save(reservation);
    }

    async findByUuid(uuid: string) {
        const reservation = await this.findOne({
            where: {
                uuid: uuid
            },
        });
        return reservation;
    }

    async findByUserUuidAndBookUuid(user_uuid: string, book_uuid: string) {
        const reservation = await this.findOne({
            where: {
                user_uuid: user_uuid,
                book_uuid: book_uuid,
            },
        });
        return reservation;
    }

    async findTopPendingReservations() {
        const pending_enteries_limit = Number(process.env.PENDING_ENTERIES_LIMIT || 10);

        const entries = await this.find({
            order: {
                created_at: "DESC",
            },
            take: pending_enteries_limit
        });

        return entries;
    }

    async deleteBookReservation(uuid: string) {
        await this.softDelete(uuid);
        return;
    }
}