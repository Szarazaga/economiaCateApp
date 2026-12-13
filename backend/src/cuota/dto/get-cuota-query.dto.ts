import { Type } from "class-transformer";
import { IsInt, IsOptional, Max, Min } from "class-validator";

export class GetCuotaQueryDTO{

    @IsOptional()
    @Type(() => Number)
    @IsInt({ message: 'El mes debe ser un número entero' })
    @Min(1, { message: 'El mes no puede ser menor a 1 (Enero)' })
    @Max(12, { message: 'El mes no puede ser mayor a 12 (Diciembre)' })
    mes?: number;

    @IsOptional()
    @Type(() => Number)
    @IsInt({ message: 'El cicloLectivoId debe ser un número entero' })
    @Min(1, { message: 'El cicloLectivoId debe ser válido' })
    cicloLectivoId?: number;

}