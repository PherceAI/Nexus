import { Injectable, Inject } from '@nestjs/common';
import { DRIZZLE, DrizzleDB } from '../../db/drizzle.module';
import { users } from '../../db/schema';
import { eq, desc } from 'drizzle-orm';
import { CreateWorkerDto } from './dto/create-worker.dto';

@Injectable()
export class WorkersService {
    constructor(@Inject(DRIZZLE) private db: DrizzleDB) { }

    async findAll() {
        return this.db.select().from(users).where(eq(users.role, 'STAFF')).orderBy(desc(users.createdAt));
    }

    async create(dto: CreateWorkerDto) {
        return this.db.insert(users).values({
            name: dto.name,
            pinCode: dto.pinCode,
            role: 'STAFF',
            workspaces: dto.workspaces,
        }).returning();
    }

    async delete(id: string) {
        return this.db.delete(users).where(eq(users.id, id)).returning();
    }
}
