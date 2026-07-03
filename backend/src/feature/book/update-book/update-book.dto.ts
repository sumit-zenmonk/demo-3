import { IsString, IsNumber, IsNotEmpty, MinLength, IsEnum, Min, IsInt, IsUUID } from 'class-validator';

export class UpdateBookDto {
    @IsString()
    @IsNotEmpty()
    title: string;

    @IsString()
    @IsNotEmpty()
    genre: string;

    @IsInt()
    @Min(1)
    total_available_copies: number;

    @IsString()
    @MinLength(3)
    cover_image: string;
}