import { Type } from "class-transformer";
import { IsDate, IsEnum, IsNotEmpty, IsOptional, IsString, MinDate } from "class-validator";
import { InvitationRole } from "../enums/invitation-role.enum.js";

export class CreateInvitationDTO {

    @IsOptional()
    @IsEnum(InvitationRole)

    rol?: InvitationRole;

    @IsOptional()
    @Type(() => Date) 
    @IsDate({ message: 'expiresAt debe ser una fecha válida' })
    @MinDate(() => new Date(), {
        message: 'La fecha de expiración debe ser en el futuro',
    })
    expiresAt?: Date;
};