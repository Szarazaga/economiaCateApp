import { Type } from 'class-transformer';
import { IsInt, IsOptional, Max, Min } from 'class-validator';

export class GetCicloLectivoQueryDTO {

    @IsOptional()
    @Type(() => Number)
    @IsInt({ message: 'El año debe ser un número entero' })
    @Min(2000, { message: 'El año no puede ser menor a 2000' })
    @Max(2100, { message: 'El año no puede ser mayor a 2100' })
    anio?: number;
}
