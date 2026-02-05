import { Controller, Get, Post, Delete, Body, Param, UseGuards } from '@nestjs/common';
import { WorkersService } from './workers.service';
import { CreateWorkerDto } from './dto/create-worker.dto';
import { JwtAuthGuard, RolesGuard } from '../auth/guards';
import { Roles } from '../auth/decorators';

@Controller('workers')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles('ADMIN')
export class WorkersController {
    constructor(private readonly workersService: WorkersService) { }

    @Get()
    findAll() {
        return this.workersService.findAll();
    }

    @Post()
    create(@Body() dto: CreateWorkerDto) {
        return this.workersService.create(dto);
    }

    @Delete(':id')
    delete(@Param('id') id: string) {
        return this.workersService.delete(id);
    }
}

