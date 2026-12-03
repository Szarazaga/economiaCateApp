import { Type } from 'class-transformer';
import { IsDate, IsInt, Max, Min } from 'class-validator';

export class CreateCicloLectivoDto {
    
    @IsInt({ message: 'El año debe ser un número entero' })
    @Min(2000, { message: 'El año no puede ser menor a 2000' })
    @Max(2100, { message: 'El año no puede ser mayor a 2100' })
    anio: number;

    @Type(() => Date)
    @IsDate({ message: 'La fecha de inicio debe ser una fecha válida (YYYY-MM-DD)' })
    fechaInicio: Date;

    @Type(() => Date)
    @IsDate({ message: 'La fecha de fin debe ser una fecha válida (YYYY-MM-DD)' })
    fechaFin: Date;
}

