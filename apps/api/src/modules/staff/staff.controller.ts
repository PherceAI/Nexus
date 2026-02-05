import { Body, Controller, Post, HttpCode, HttpStatus } from '@nestjs/common';
import { Throttle } from '@nestjs/throttler';
import { StaffService } from './staff.service';
import { CreateHousekeepingReportDto, CreateLaundryCycleDto, StaffLoginDto } from './dto/staff.dto';

@Controller('staff')
export class StaffController {
    constructor(private readonly staffService: StaffService) { }

    @Post('login')
    @HttpCode(HttpStatus.OK)
    @Throttle({ default: { limit: 5, ttl: 60000 } }) // 5 attempts per 60 seconds
    async login(@Body() loginDto: StaffLoginDto) {
        return this.staffService.login(loginDto.pin);
    }

    @Post('housekeeping')
    async createHousekeepingReport(@Body() dto: CreateHousekeepingReportDto) {
        return this.staffService.createHousekeepingReport(dto);
    }

    @Post('laundry')
    async createLaundryCycle(@Body() dto: CreateLaundryCycleDto) {
        return this.staffService.createLaundryCycle(dto);
    }
}

