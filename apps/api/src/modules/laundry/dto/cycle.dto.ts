import { IsString, IsNotEmpty, IsObject, IsEnum, IsNumber, Min, IsOptional, ValidateNested, IsUUID } from 'class-validator';
import { Type } from 'class-transformer';

export class LaundryItemsDto {
    @IsOptional()
    @IsNumber()
    @Min(0)
    towelsLarge?: number;

    @IsOptional()
    @IsNumber()
    @Min(0)
    towelsSmall?: number;

    @IsOptional()
    @IsNumber()
    @Min(0)
    sheetsLarge?: number;

    @IsOptional()
    @IsNumber()
    @Min(0)
    sheetsSmall?: number;

    @IsOptional()
    @IsNumber()
    @Min(0)
    pillowcases?: number;

    @IsOptional()
    @IsNumber()
    @Min(0)
    dube?: number;

    @IsOptional()
    @IsNumber()
    @Min(0)
    others?: number;
}

export class CreateCycleDto {
    @IsUUID()
    @IsNotEmpty()
    machineId!: string;

    @IsUUID()
    @IsNotEmpty()
    cycleTypeId!: string;

    @IsNumber()
    @Min(0)
    soapUsedMl!: number;

    @IsNumber()
    @Min(0)
    loadWeightKg!: number;

    @IsObject()
    @ValidateNested()
    @Type(() => LaundryItemsDto)
    itemsWashed!: LaundryItemsDto;
}

export enum LaundryPhase {
    WASHED = 'WASHED',
    FOLDED = 'FOLDED',
    IRONED = 'IRONED',
}

export class UpdatePhaseDto {
    @IsEnum(LaundryPhase)
    phase!: LaundryPhase;
}

export class CreateDailyReportDto {
    @IsString()
    @IsOptional()
    observations?: string;
}
