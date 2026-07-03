import { Column, CreateDateColumn, DeleteDateColumn, Entity, JoinColumn, ManyToOne, OneToMany, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";
import { UserEntity } from "../user/user.entity";
import { BorrowBookEntity } from "../borrow-book/borrow-book.entity";
import { BookGenreEntity } from "../book-genre/book-genre.entity";

@Entity('book')
export class BookEntity {
    @PrimaryGeneratedColumn('uuid')
    uuid: string;

    @Column({ nullable: false })
    title: string;

    @Column({ type: "uuid" })
    author_uuid: string;

    @Column({ type: "uuid" })
    genre_uuid: string;

    @Column({ type: "int", default: 0, nullable: false })
    total_available_copies: number;

    @Column({ type: "varchar", nullable: true })
    cover_image: string;

    @Column({ type: "bool", default: "false" })
    is_unavailable: boolean;

    @ManyToOne(() => UserEntity, (user) => user.books, { nullable: false, onDelete: 'CASCADE' })
    @JoinColumn({ name: "author_uuid" })
    author: UserEntity;

    @ManyToOne(() => BookGenreEntity, (genre) => genre.books, { eager: true })
    @JoinColumn({ name: "genre_uuid" })
    genre: BookGenreEntity;

    @OneToMany(() => BorrowBookEntity, (borrowBookUser) => borrowBookUser.book)
    borrowed_users: BorrowBookEntity[];

    @CreateDateColumn()
    created_at: Date;

    @UpdateDateColumn()
    updated_at: Date;

    @DeleteDateColumn({ nullable: true })
    deleted_at: Date;
}
