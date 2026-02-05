import { Inject, Injectable, UnauthorizedException } from '@nestjs/common';
import { DRIZZLE, DrizzleDB, users, roomCleaningLogs, laundryCyclesLogs, machines, laundryCycleTypes } from '../../db'; // Ajusta la ruta si es necesario
import { eq } from 'drizzle-orm';
import { CreateHousekeepingReportDto, CreateLaundryCycleDto } from './dto/staff.dto';

@Injectable()
export class StaffService {
    constructor(@Inject(DRIZZLE) private db: DrizzleDB) { }

    async login(pin: string) {
        const user = await this.db.query.users.findFirst({
            where: eq(users.pinCode, pin),
        });

        if (!user) {
            throw new UnauthorizedException('PIN inválido');
        }

        return {
            id: user.id,
            name: user.name,
            role: user.role,
            workspaces: user.workspaces,
        };
    }

    async createHousekeepingReport(dto: CreateHousekeepingReportDto) {
        const result = await this.db.insert(roomCleaningLogs).values({
            staffId: dto.staffId,
            roomNumber: dto.roomNumber,
            linenOutCount: dto.linenOutCount,
            towelsOutCount: dto.towelsOutCount,
            observations: dto.observations,
            erpValidationStatus: 'PENDING',
        }).returning();

        return result[0];
    }

    async createLaundryCycle(dto: CreateLaundryCycleDto) {
        // Fetch Machine and Type for Snapshotting (Duplicated logic from LaundryService for now)
        const machine = await this.db.query.machines.findFirst({
            where: eq(machines.id, dto.machineId),
        });

        const cycleType = await this.db.query.laundryCycleTypes.findFirst({
            where: eq(laundryCycleTypes.id, dto.cycleTypeId),
        });

        if (!machine) throw new Error('Máquina no encontrada');
        if (!cycleType) throw new Error('Tipo de ciclo no encontrado');

        const [cycle] = await this.db.insert(laundryCyclesLogs).values({
            staffId: dto.staffId,
            machineId: dto.machineId,
            cycleTypeId: dto.cycleTypeId,
            snapshotMachineName: machine.name,
            snapshotCycleName: cycleType.name,
            soapUsedMl: dto.soapUsedMl,
            loadWeightKg: dto.loadWeightKg,
            itemsWashed: dto.itemsWashed as any,
            status: 'IN_PROGRESS',
        }).returning();

        return cycle;
    }
}
