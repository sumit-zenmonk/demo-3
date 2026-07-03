import { BeforeInsert, Column, CreateDateColumn, DeleteDateColumn, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";
import { UserEntity } from "../user/user.entity";
import { BookEntity } from "../book/book.entity";
import { BorrowBookStatusEnum } from "./borrow-book.enum";

@Entity('borrow_book')
export class BorrowBookEntity {
    @PrimaryGeneratedColumn('uuid')
    uuid: string;

    @Column({ type: "uuid" })
    user_uuid: string;

    @Column({ type: "uuid" })
    book_uuid: string;

    @Column({ type: 'int', default: 0 })
    penalty: number;

    @Column({ type: 'timestamp' })
    due_date: Date;

    @Column({ type: 'timestamp' })
    suspend_date: Date;

    @ManyToOne(() => UserEntity, (user) => user.borrowed_books, { nullable: false, onDelete: 'CASCADE', eager: true })
    @JoinColumn({ name: "user_uuid" })
    user: UserEntity;

    @ManyToOne(() => BookEntity, (book) => book.borrowed_users, { nullable: false, onDelete: 'CASCADE', eager: true })
    @JoinColumn({ name: "book_uuid" })
    book: BookEntity;

    @Column({ type: "enum", enum: BorrowBookStatusEnum, default: BorrowBookStatusEnum.PENDING })
    status: BorrowBookStatusEnum;

    @BeforeInsert()
    setDueDate() {
        if (!this.due_date) {
            const date = new Date();
            date.setDate(date.getDate() + Number(process.env.MAX_BORROW_BOOK_DUE_PERIOD || 7));
            this.due_date = date;
        }
    }

    @BeforeInsert()
    setSuspendDate() {
        if (!this.suspend_date) {
            const date = new Date();
            date.setDate(date.getDate() + Number(process.env.MAX_BORROW_BOOK_SUSPEND_AFER_PERIOD || 7));
            this.suspend_date = date;
        }
    }

    @CreateDateColumn()
    created_at: Date;

    @UpdateDateColumn()
    updated_at: Date;

    @DeleteDateColumn({ nullable: true })
    deleted_at: Date;
}
