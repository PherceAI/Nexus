import { Injectable, Inject, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { DRIZZLE, DrizzleDB } from '../../db/drizzle.module';
import { users } from '../../db/schema';
import { eq, and } from 'drizzle-orm';
import * as bcrypt from 'bcrypt';
import { AdminLoginDto } from './dto/login.dto';

@Injectable()
export class AuthService {
    constructor(
        @Inject(DRIZZLE) private db: DrizzleDB,
        private jwtService: JwtService,
    ) { }

    async validateAdmin(dto: AdminLoginDto): Promise<any> {
        const [user] = await this.db
            .select()
            .from(users)
            .where(and(eq(users.email, dto.email), eq(users.role, 'ADMIN')));

        if (user && user.passwordHash) {
            const isMatch = await bcrypt.compare(dto.password, user.passwordHash);
            if (isMatch) {
                const { passwordHash, ...result } = user;
                return result;
            }
        }
        return null;
    }

    async login(user: any) {
        const payload = { email: user.email, sub: user.id, role: user.role };
        return {
            access_token: this.jwtService.sign(payload),
            user: {
                id: user.id,
                name: user.name,
                email: user.email,
                role: user.role,
            },
        };
    }
}
