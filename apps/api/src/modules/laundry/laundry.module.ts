import { Module } from '@nestjs/common';
import { LaundryController } from './laundry.controller';
import { LaundryService } from './laundry.service';
import { AuthModule } from '../auth/auth.module';

@Module({
    imports: [AuthModule],
    controllers: [LaundryController],
    providers: [LaundryService],
    exports: [LaundryService],
})
export class LaundryModule { }

