import { Injectable, Inject, Logger, NotFoundException, ForbiddenException } from '@nestjs/common';
import { DRIZZLE, DrizzleDB } from '../../db/drizzle.module';
import { laundryCyclesLogs, users, laundryDailyReports, machines, laundryCycleTypes } from '../../db/schema';
import { eq, desc, gte, lte, and, sql, count, sum } from 'drizzle-orm';
import { GetCyclesQueryDto, GetAnalyticsQueryDto } from './dto/laundry.dto';
import { CreateCycleDto, UpdatePhaseDto, LaundryPhase, CreateDailyReportDto } from './dto/cycle.dto';

@Injectable()
export class LaundryService {
    private readonly logger = new Logger(LaundryService.name);

    constructor(@Inject(DRIZZLE) private db: DrizzleDB) { }

    /**
     * Get all laundry cycles with optional filters and pagination
     */
    async findAll(query: GetCyclesQueryDto) {
        const { page = 1, limit = 20, machineId, staffId, dateFrom, dateTo } = query;
        const offset = (page - 1) * limit;

        // Build dynamic where conditions
        const conditions = [];

        if (machineId) {
            conditions.push(eq(laundryCyclesLogs.machineId, machineId));
        }
        if (staffId) {
            conditions.push(eq(laundryCyclesLogs.staffId, staffId));
        }
        if (dateFrom) {
            conditions.push(gte(laundryCyclesLogs.createdAt, new Date(dateFrom)));
        }
        if (dateTo) {
            conditions.push(lte(laundryCyclesLogs.createdAt, new Date(dateTo)));
        }

        const whereClause = conditions.length > 0 ? and(...conditions) : undefined;

        // Get cycles with staff info and machine/cycle details
        const cycles = await this.db
            .select({
                id: laundryCyclesLogs.id,
                machineId: laundryCyclesLogs.machineId,
                machineName: machines.name, // Joined info
                cycleTypeId: laundryCyclesLogs.cycleTypeId,
                cycleTypeName: laundryCycleTypes.name, // Joined info
                soapUsedMl: laundryCyclesLogs.soapUsedMl,
                loadWeightKg: laundryCyclesLogs.loadWeightKg,
                itemsWashed: laundryCyclesLogs.itemsWashed,
                createdAt: laundryCyclesLogs.createdAt,
                staffId: laundryCyclesLogs.staffId,
                staffName: users.name,
                status: laundryCyclesLogs.status,
            })
            .from(laundryCyclesLogs)
            .leftJoin(users, eq(laundryCyclesLogs.staffId, users.id))
            .leftJoin(machines, eq(laundryCyclesLogs.machineId, machines.id))
            .leftJoin(laundryCycleTypes, eq(laundryCyclesLogs.cycleTypeId, laundryCycleTypes.id))
            .where(whereClause)
            .orderBy(desc(laundryCyclesLogs.createdAt))
            .limit(limit)
            .offset(offset);

        // Get total count for pagination
        const totalResult = await this.db
            .select({ count: count() })
            .from(laundryCyclesLogs)
            .where(whereClause);

        const total = totalResult[0]?.count || 0;

        return {
            data: cycles,
            meta: {
                page,
                limit,
                total,
                totalPages: Math.ceil(total / limit),
            },
        };
    }

    /**
     * Get a single cycle by ID
     */
    async findOne(id: string) {
        const cycle = await this.db
            .select({
                id: laundryCyclesLogs.id,
                machineId: laundryCyclesLogs.machineId,
                machineName: machines.name,
                cycleTypeId: laundryCyclesLogs.cycleTypeId,
                cycleTypeName: laundryCycleTypes.name,
                soapUsedMl: laundryCyclesLogs.soapUsedMl,
                loadWeightKg: laundryCyclesLogs.loadWeightKg,
                itemsWashed: laundryCyclesLogs.itemsWashed,
                createdAt: laundryCyclesLogs.createdAt,
                staffId: laundryCyclesLogs.staffId,
                staffName: users.name,
                status: laundryCyclesLogs.status,
                calcWashedAt: laundryCyclesLogs.calcWashedAt,
                calcFoldedAt: laundryCyclesLogs.calcFoldedAt,
                calcIronedAt: laundryCyclesLogs.calcIronedAt,
            })
            .from(laundryCyclesLogs)
            .leftJoin(users, eq(laundryCyclesLogs.staffId, users.id))
            .leftJoin(machines, eq(laundryCyclesLogs.machineId, machines.id))
            .leftJoin(laundryCycleTypes, eq(laundryCyclesLogs.cycleTypeId, laundryCycleTypes.id))
            .where(eq(laundryCyclesLogs.id, id))
            .limit(1);

        return cycle[0] || null;
    }

    /**
     * Get analytics for dashboard (aggregated metrics)
     */
    async getAnalytics(query: GetAnalyticsQueryDto) {
        const { dateFrom, dateTo } = query;

        // Build date conditions
        const conditions = [];
        if (dateFrom) {
            conditions.push(gte(laundryCyclesLogs.createdAt, new Date(dateFrom)));
        }
        if (dateTo) {
            conditions.push(lte(laundryCyclesLogs.createdAt, new Date(dateTo)));
        }
        const whereClause = conditions.length > 0 ? and(...conditions) : undefined;

        // Total metrics
        const totals = await this.db
            .select({
                totalCycles: count(),
                totalSoapMl: sum(laundryCyclesLogs.soapUsedMl),
                totalWeightKg: sum(laundryCyclesLogs.loadWeightKg),
            })
            .from(laundryCyclesLogs)
            .where(whereClause);

        // Cycles per machine
        const byMachine = await this.db
            .select({
                machineName: machines.name,
                cycles: count(),
                soapMl: sum(laundryCyclesLogs.soapUsedMl),
                weightKg: sum(laundryCyclesLogs.loadWeightKg),
            })
            .from(laundryCyclesLogs)
            .leftJoin(machines, eq(laundryCyclesLogs.machineId, machines.id))
            .where(whereClause)
            .groupBy(machines.name);

        // Cycles per day (last 7 days)
        const sevenDaysAgo = new Date();
        sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

        const byDay = await this.db
            .select({
                date: sql<string>`DATE(${laundryCyclesLogs.createdAt})`.as('date'),
                cycles: count(),
                soapMl: sum(laundryCyclesLogs.soapUsedMl),
                weightKg: sum(laundryCyclesLogs.loadWeightKg),
            })
            .from(laundryCyclesLogs)
            .where(gte(laundryCyclesLogs.createdAt, sevenDaysAgo))
            .groupBy(sql`DATE(${laundryCyclesLogs.createdAt})`)
            .orderBy(sql`DATE(${laundryCyclesLogs.createdAt})`);

        return {
            totals: {
                cycles: totals[0]?.totalCycles || 0,
                soapMl: Number(totals[0]?.totalSoapMl) || 0,
                weightKg: Number(totals[0]?.totalWeightKg) || 0,
            },
            byMachine,
            byDay,
        };
    }

    /**
     * Get cycles for a specific staff member (for their history)
     */
    async findByStaff(staffId: string, limit = 10) {
        const cycles = await this.db
            .select({
                id: laundryCyclesLogs.id,
                machineName: machines.name,
                cycleTypeName: laundryCycleTypes.name,
                soapUsedMl: laundryCyclesLogs.soapUsedMl,
                loadWeightKg: laundryCyclesLogs.loadWeightKg,
                itemsWashed: laundryCyclesLogs.itemsWashed,
                createdAt: laundryCyclesLogs.createdAt,
                status: laundryCyclesLogs.status,
            })
            .from(laundryCyclesLogs)
            .leftJoin(machines, eq(laundryCyclesLogs.machineId, machines.id))
            .leftJoin(laundryCycleTypes, eq(laundryCyclesLogs.cycleTypeId, laundryCycleTypes.id))
            .where(eq(laundryCyclesLogs.staffId, staffId))
            .orderBy(desc(laundryCyclesLogs.createdAt))
            .limit(limit);

        return cycles;
    }

    /**
     * Get list of configured machines (Dynamic from DB)
     */
    async getMachines() {
        return this.db
            .select()
            .from(machines)
            .where(eq(machines.status, 'ACTIVE'))
            .orderBy(machines.name);
    }

    /**
     * Get list of cycle types (Dynamic from DB)
     */
    async getCycleTypes() {
        return this.db
            .select()
            .from(laundryCycleTypes)
            .where(eq(laundryCycleTypes.isActive, 'true')) // Using string 'true' as per schema
            .orderBy(laundryCycleTypes.name);
    }


    /**
     * Start a new laundry cycle
     */
    async startCycle(dto: CreateCycleDto, staffId: string) {
        // Business Rule: One active cycle per staff member at a time (Quality Control)
        // Note: This is now also enforced by a Partial Unique Index in DB for safety.
        // We keep this check for user-friendly error messages before hitting DB error.
        const activeCycle = await this.db
            .select()
            .from(laundryCyclesLogs)
            .where(and(
                eq(laundryCyclesLogs.staffId, staffId),
                eq(laundryCyclesLogs.status, 'IN_PROGRESS')
            ))
            .limit(1);

        if (activeCycle.length > 0) {
            throw new Error('Ya tienes un ciclo en progreso. Completa el anterior antes de iniciar uno nuevo.');
        }

        // Fetch Machine and Type for Snapshotting
        const machine = await this.db.query.machines.findFirst({
            where: eq(machines.id, dto.machineId),
        });

        const cycleType = await this.db.query.laundryCycleTypes.findFirst({
            where: eq(laundryCycleTypes.id, dto.cycleTypeId),
        });

        if (!machine) throw new Error('Máquina no encontrada');
        if (!cycleType) throw new Error('Tipo de ciclo no encontrado');

        const [cycle] = await this.db
            .insert(laundryCyclesLogs)
            .values({
                staffId,
                machineId: dto.machineId,
                cycleTypeId: dto.cycleTypeId,


                // Snapshots for audit
                snapshotMachineName: machine.name,
                snapshotCycleName: cycleType.name,

                soapUsedMl: dto.soapUsedMl,
                loadWeightKg: dto.loadWeightKg,
                itemsWashed: dto.itemsWashed as any,
                status: 'IN_PROGRESS',
            })
            .returning();

        this.logger.log(`Ciclo iniciado: ${cycle.id} por staff ${staffId} en máquina ${machine.name}`);
        return cycle;
    }

    /**
     * Update a phase (Checklist)
     * Validates ownership: staff can only update their own cycles
     */
    async updatePhase(id: string, dto: UpdatePhaseDto, staffId: string) {
        // Verify ownership - staff can only update their own cycles
        const cycle = await this.findOne(id);
        if (!cycle) {
            throw new NotFoundException('Ciclo no encontrado');
        }
        if (cycle.staffId !== staffId) {
            throw new ForbiddenException('No puedes modificar un ciclo que no te pertenece');
        }

        const updateData: any = {};
        const now = new Date();

        switch (dto.phase) {
            case LaundryPhase.WASHED:
                updateData.calcWashedAt = now;
                break;
            case LaundryPhase.FOLDED:
                updateData.calcFoldedAt = now;
                break;
            case LaundryPhase.IRONED:
                updateData.calcIronedAt = now;
                break;
        }

        const [updatedCycle] = await this.db
            .update(laundryCyclesLogs)
            .set(updateData)
            .where(eq(laundryCyclesLogs.id, id))
            .returning();

        return updatedCycle;
    }

    /**
     * Complete a cycle
     * Validates ownership: staff can only complete their own cycles
     */
    async completeCycle(id: string, staffId: string) {
        // Strict Check: Ensure all phases are recorded before completion for compliance
        const cycle = await this.findOne(id);
        if (!cycle) {
            throw new NotFoundException('Ciclo no encontrado');
        }
        if (cycle.staffId !== staffId) {
            throw new ForbiddenException('No puedes completar un ciclo que no te pertenece');
        }

        // Optional: strict check mechanism can be enabled via config
        // For now, we trust the flow but we could check timestamps here.

        const [updated] = await this.db
            .update(laundryCyclesLogs)
            .set({ status: 'COMPLETED' })
            .where(eq(laundryCyclesLogs.id, id))
            .returning();

        this.logger.log(`Ciclo completado: ${id} por staff ${staffId}`);
        return updated;
    }

    /**
     * Get daily progress for staff
     */
    async getDailyProgress(staffId: string) {
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        // Count completed cycles today
        const [result] = await this.db
            .select({ count: count() })
            .from(laundryCyclesLogs)
            .where(and(
                eq(laundryCyclesLogs.staffId, staffId),
                eq(laundryCyclesLogs.status, 'COMPLETED'),
                gte(laundryCyclesLogs.createdAt, today)
            ));

        // Check if daily report exists
        const [report] = await this.db
            .select()
            .from(laundryDailyReports)
            .where(and(
                eq(laundryDailyReports.staffId, staffId),
                gte(laundryDailyReports.reportDate, today)
            ))
            .limit(1);

        // Find active cycle (IN_PROGRESS)
        const [activeCycle] = await this.db
            .select()
            .from(laundryCyclesLogs)
            .where(and(
                eq(laundryCyclesLogs.staffId, staffId),
                eq(laundryCyclesLogs.status, 'IN_PROGRESS')
            ))
            .orderBy(desc(laundryCyclesLogs.createdAt)) // Latest one
            .limit(1);

        return {
            completedCycles: result?.count || 0,
            goal: 5,
            dailyReportSubmitted: !!report,
            activeCycle: activeCycle || null
        };
    }

    /**
     * Submit daily report
     */
    async submitDailyReport(staffId: string, dto: CreateDailyReportDto) {
        // Business Rule: Only one report per day per staff
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        const existingReport = await this.db
            .select()
            .from(laundryDailyReports)
            .where(and(
                eq(laundryDailyReports.staffId, staffId),
                gte(laundryDailyReports.reportDate, today)
            ))
            .limit(1);

        if (existingReport.length > 0) {
            throw new Error('Ya has enviado tu reporte diario hoy.');
        }

        const [report] = await this.db
            .insert(laundryDailyReports)
            .values({
                staffId,
                observations: dto.observations,
                reportDate: new Date(),
            })
            .returning();

        this.logger.log(`Reporte diario enviado por staff ${staffId}`);
        return report;
    }
}
