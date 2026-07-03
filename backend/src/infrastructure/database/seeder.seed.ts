import { faker } from '@faker-js/faker';
import { dataSource, options } from './data-source';
import { UserEntity } from 'src/domain/user/user.entity';
import { UserRoleEnum } from 'src/domain/user/user.enum';
import { BookEntity } from 'src/domain/book/book.entity';
import { BcryptService } from '../service/bcrypt.service';
import { BookGenreEntity } from 'src/domain/book-genre/book-genre.entity';

// hardcoded users for all microservices
const users = [
    {
        uuid: 'c0a80101-7b1d-4a9f-8c1a-123456789001',
        email: 'user1@gmail.com',
        username: 'user 1',
    },
    {
        uuid: 'c0a80102-7b1d-4a9f-8c1a-123456789002',
        email: 'user2@gmail.com',
        username: 'user 2',
    },
];

async function create() {
    dataSource.setOptions({
        ...options,
    });

    await dataSource.initialize();

    const bcryptService = new BcryptService();
    const hashedPassword = await bcryptService.hashPassword("123");

    const queryRunner = dataSource.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
        // use same users across all services
        for (const user of users) {
            const created_user = await queryRunner.manager.save(UserEntity, {
                uuid: user.uuid,
                email: user.email,
                password: hashedPassword,
                username: user.username,
                role: UserRoleEnum.ADMIN
            });

            console.log('Created User:', created_user);


            // 3 random books for each user
            for (let i = 0; i < 3; i++) {
                const created_genre = await queryRunner.manager.save(BookGenreEntity, {
                    uuid: user.uuid,
                    title: faker.book.genre()
                });

                const created_book = await queryRunner.manager.save(BookEntity, {
                    title: faker.book.title(),
                    author_uuid: created_user.uuid,
                    genre_uuid: created_genre.uuid,
                    total_available_copies: faker.number.int({ min: 1, max: 20 }),
                    cover_image: faker.image.urlLoremFlickr({ category: 'bookcover' }),
                });

                console.log('Created Book:', created_book);
            }
        }

        await queryRunner.commitTransaction();
        console.info('✅ Seeded successfully');
    } catch (error) {
        await queryRunner.rollbackTransaction();
        console.error('❌ Something went wrong:', error);
    } finally {
        await queryRunner.release();
        await dataSource.destroy();
    }
}

void create();
