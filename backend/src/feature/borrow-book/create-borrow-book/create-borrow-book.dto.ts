import { IsString, IsNumber, IsNotEmpty, MinLength, IsEnum, Min, IsInt, IsUUID } from 'class-validator';

export class CreateBorrowBookDto {
    @IsUUID()
    @IsNotEmpty()
    book_uuid: string;
}