import { IsNotEmpty, IsUUID } from 'class-validator';

export class CreateBookReservationDto {
    @IsUUID()
    @IsNotEmpty()
    user_uuid: string;

    @IsUUID()
    @IsNotEmpty()
    book_uuid: string;
}