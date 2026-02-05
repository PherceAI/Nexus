import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
    getHealth() {
        return {
            status: 'ok',
            timestamp: new Date().toISOString(),
            uptime: process.uptime(),
        };
    }

    getApiInfo() {
        return {
            name: 'Hotelero Pro API',
            version: '1.0.0',
            environment: process.env.NODE_ENV || 'development',
        };
    }
}
