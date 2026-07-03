import { Column, CreateDateColumn, DeleteDateColumn, Entity, OneToMany, OneToOne, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";
import { UserRoleEnum } from "./user.enum";
import { BookEntity } from "../book/book.entity";
import { BorrowBookEntity } from "../borrow-book/borrow-book.entity";

@Entity('user')
export class UserEntity {
    @PrimaryGeneratedColumn('uuid')
    uuid: string;

    @Column({ nullable: false , unique: true })
    username: string;

    @Column({ type: "varchar", unique: true, nullable: true })
    email: string;

    @Column({ type: "varchar", nullable: true })
    password: string;

    @Column({
        type: 'enum',
        enum: UserRoleEnum,
        default: UserRoleEnum.USER,
        nullable: false
    })
    role: UserRoleEnum;

    @Column({ type: "bool", default: false })
    is_borrowing_suspended: boolean;

    @OneToMany(() => BookEntity, (book) => book.author)
    books: BookEntity[];

    @OneToMany(() => BorrowBookEntity, (borrowBookUser) => borrowBookUser.user)
    borrowed_books: BorrowBookEntity[];

    @CreateDateColumn()
    created_at: Date;

    @UpdateDateColumn()
    updated_at: Date;

    @DeleteDateColumn({ nullable: true })
    deleted_at: Date;
}