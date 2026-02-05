import { Controller, Get, Param, Query, UseGuards, Post, Body, Patch, Req, ForbiddenException } from '@nestjs/common';
import { LaundryService } from './laundry.service';
import { GetCyclesQueryDto, GetAnalyticsQueryDto } from './dto/laundry.dto';
import { CreateCycleDto, UpdatePhaseDto, CreateDailyReportDto } from './dto/cycle.dto';
import { JwtAuthGuard, RolesGuard } from '../auth/guards';
import { Roles } from '../auth/decorators';

@Controller('laundry')
@UseGuards(JwtAuthGuard)
export class LaundryController {
    constructor(private readonly laundryService: LaundryService) { }

    /**
     * GET /laundry/cycles
     * List all laundry cycles with pagination and filters
     */
    @Get('cycles')
    async findAll(@Query() query: GetCyclesQueryDto) {
        return this.laundryService.findAll(query);
    }

    /**
     * GET /laundry/cycles/:id
     * Get a single cycle by ID
     */
    @Get('cycles/:id')
    async findOne(@Param('id') id: string) {
        return this.laundryService.findOne(id);
    }

    /**
     * GET /laundry/analytics
     * Get aggregated metrics for dashboard (ADMIN only)
     */
    @Get('analytics')
    @UseGuards(RolesGuard)
    @Roles('ADMIN')
    async getAnalytics(@Query() query: GetAnalyticsQueryDto) {
        return this.laundryService.getAnalytics(query);
    }

    /**
     * GET /laundry/machines
     * Get list of configured machines
     */
    @Get('machines')
    getMachines() {
        return this.laundryService.getMachines();
    }

    /**
     * GET /laundry/cycle-types
     * Get list of cycle types
     */
    @Get('cycle-types')
    getCycleTypes() {
        return this.laundryService.getCycleTypes();
    }

    /**
     * GET /laundry/staff/:staffId
     * Get cycles for a specific staff member (their history)
     */
    @Get('staff/:staffId')
    async findByStaff(@Param('staffId') staffId: string, @Req() req: any) {
        // Security Check: Only ADMIN or the same user can view history (IDOR protection)
        const user = req.user;
        if (user.role !== 'ADMIN' && (user.sub || user.id) !== staffId) {
            throw new ForbiddenException('No tienes permiso para ver el historial de otro empleado.');
        }

        return this.laundryService.findByStaff(staffId);
    }

    /**
     * POST /laundry/cycles
     * Start a new laundry cycle
     */
    @Post('cycles')
    async startCycle(@Body() dto: CreateCycleDto, @Req() req: any) {
        // Assuming sub is the userId from JWT
        const staffId = req.user.sub || req.user.id;
        return this.laundryService.startCycle(dto, staffId);
    }

    /**
     * PATCH /laundry/cycles/:id/phase
     * Update cycle phase (checklist)
     */
    @Patch('cycles/:id/phase')
    async updatePhase(@Param('id') id: string, @Body() dto: UpdatePhaseDto, @Req() req: any) {
        const staffId = req.user.sub || req.user.id;
        return this.laundryService.updatePhase(id, dto, staffId);
    }

    /**
     * POST /laundry/cycles/:id/complete
     * Finalize cycle
     */
    @Post('cycles/:id/complete')
    async completeCycle(@Param('id') id: string, @Req() req: any) {
        const staffId = req.user.sub || req.user.id;
        return this.laundryService.completeCycle(id, staffId);
    }

    /**
     * GET /laundry/daily-progress
     * Get progress for current logged user
     */
    @Get('daily-progress')
    async getDailyProgress(@Req() req: any) {
        const staffId = req.user.sub || req.user.id;
        return this.laundryService.getDailyProgress(staffId);
    }

    /**
     * POST /laundry/daily-report
     * Submit end of day report
     */
    @Post('daily-report')
    async submitDailyReport(@Body() dto: CreateDailyReportDto, @Req() req: any) {
        const staffId = req.user.sub || req.user.id;
        return this.laundryService.submitDailyReport(staffId, dto);
    }
}

