import { IsString, IsArray, Length } from 'class-validator';

export class CreateWorkerDto {
    @IsString()
    name!: string;

    @IsString()
    @Length(4, 4)
    pinCode!: string;

    @IsArray()
    @IsString({ each: true })
    workspaces!: string[];
}
