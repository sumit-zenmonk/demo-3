import { Injectable } from "@nestjs/common";
import { UserEntity } from "src/domain/user/user.entity";
import { DataSource, Not, Repository } from "typeorm";

@Injectable()
export class UserRepository extends Repository<UserEntity> {
    constructor(private readonly dataSource: DataSource) {
        super(UserEntity, dataSource.createEntityManager());
    }

    async register(body: Partial<UserEntity>) {
        const user = this.create(body);
        return await this.save(user);
    }

    async findByUuid(uuid: string) {
        const user = await this.findOne({
            where: {
                uuid: uuid
            },
            select: {
                email: true,
                username: true,
                uuid: true,
                role: true
            }
        });
        return user;
    }

    async findByEmail(email: string) {
        const user = await this.findOne({
            where: {
                email: email
            },
            select: {
                email: true,
                username: true,
                uuid: true,
                password: true,
                role: true
            }
        });
        return user;
    }

    async findByEmailOrUsername(email: string, username: string) {
        const user = await this.findOne({
            where: [
                { email: email },
                { username: username }
            ],
            select: { email: true, username: true, uuid: true, password: true, role: true }
        });

        return user;
    }

}
