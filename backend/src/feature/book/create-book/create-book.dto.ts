import { IsString, IsNumber, IsNotEmpty, MinLength, IsEnum, Min, IsInt } from 'class-validator';

export class CreateBookDto {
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