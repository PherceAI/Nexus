import { IsInt, IsNotEmpty, IsNumber, IsOptional, IsString, IsUUID, Min, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';

export class StaffLoginDto {
    @IsString()
    @IsNotEmpty()
    pin!: string;
}

export class CreateHousekeepingReportDto {
    @IsUUID()
    @IsNotEmpty()
    staffId!: string;

    @IsString()
    @IsNotEmpty()
    roomNumber!: string;

    @IsInt()
    @Min(0)
    linenOutCount!: number;

    @IsInt()
    @Min(0)
    towelsOutCount!: number;

    @IsString()
    @IsOptional()
    observations?: string;
}

export class CreateLaundryCycleDto {
    @IsUUID()
    @IsNotEmpty()
    staffId!: string;

    @IsString()
    @IsNotEmpty()
    machineId!: string;

    @IsUUID()
    @IsNotEmpty()
    cycleTypeId!: string;

    @IsInt()
    @Min(1)
    soapUsedMl!: number;

    @IsNumber()
    @Min(0.1)
    loadWeightKg!: number;

    @IsOptional()
    itemsWashed?: Record<string, number>;
}
