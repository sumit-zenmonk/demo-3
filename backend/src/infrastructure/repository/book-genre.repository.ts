import { Injectable } from "@nestjs/common";
import { BookGenreEntity } from "src/domain/book-genre/book-genre.entity";
import { DataSource, Not, Repository } from "typeorm";

@Injectable()
export class BookGenreRepository extends Repository<BookGenreEntity> {
    constructor(private readonly dataSource: DataSource) {
        super(BookGenreEntity, dataSource.createEntityManager());
    }

    async createGenre(body: Partial<BookGenreEntity>) {
        const genre = this.create(body);
        return await this.save(genre);
    }

    async findByUuid(uuid: string) {
        const genre = await this.findOne({
            where: {
                uuid: uuid
            },
        });
        return genre;
    }

    async findByTitle(title: string) {
        const genre = await this.findOne({
            where: {
                title: title
            },
        });
        return genre;
    }
}