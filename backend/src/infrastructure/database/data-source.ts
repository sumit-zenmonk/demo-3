//Data-Source imports
import { DataSource, DataSourceOptions } from "typeorm";
import 'dotenv/config';

//Entities
import { UserEntity } from "src/domain/user/user.entity";
import { BookEntity } from "src/domain/book/book.entity";
import { BorrowBookEntity } from "src/domain/borrow-book/borrow-book.entity";
import { BookGenreEntity } from "src/domain/book-genre/book-genre.entity";
import { BookReservationEntity } from "src/domain/book-reservation/book-reservation.entity";

const options: DataSourceOptions = {
    type: process.env.DB_POSTGRES_TYPE as any,
    host: process.env.DB_POSTGRES_HOST,
    port: process.env.DB_POSTGRES_PORT as any,
    username: process.env.DB_POSTGRES_USERNAME,
    password: process.env.DB_POSTGRES_PASSWORD,
    database: process.env.DB_POSTGRES_DATABASE,
    entities: [
        UserEntity,
        BookGenreEntity, BookEntity, BorrowBookEntity,
        BookReservationEntity,
    ],
    synchronize: false,
    migrations: ['dist/infrastructure/database/migrations/*{.ts,.js}'],
};

const dataSource = new DataSource(options);

export { dataSource, options };