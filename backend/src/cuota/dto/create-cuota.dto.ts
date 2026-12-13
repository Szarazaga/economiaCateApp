import { Type } from "class-transformer";
import { IsInt, IsNumber, IsPositive, Max, Min } from "class-validator";

export class CreateCuotaDTO {
    @Type(() => Number)
    @IsInt({ message: 'El mes debe ser un número entero' })
    @Min(1, { message: 'El mes no puede ser menor a 1 (Enero)' })
    @Max(12, { message: 'El mes no puede ser mayor a 12 (Diciembre)' })
    mes: number;

    @Type(() => Number)
    @IsNumber(
        { maxDecimalPlaces: 2, allowNaN: false, allowInfinity: false },
        { message: 'El monto debe ser un número válido con hasta 2 decimales' },
    )
    @IsPositive({ message: 'El monto debe ser mayor a 0' })
    @Max(99999999.99, { message: 'El monto supera el límite permitido' })
    montoConHermanos: number;

    @Type(() => Number)
    @IsNumber(
        { maxDecimalPlaces: 2, allowNaN: false, allowInfinity: false },
        { message: 'El monto debe ser un número válido con hasta 2 decimales' },
    )
    @IsPositive({ message: 'El monto debe ser mayor a 0' })
    @Max(99999999.99, { message: 'El monto supera el límite permitido' })
    montoSinHermanos: number;

    @Type(() => Number)
    @IsInt({ message: 'El cicloLectivoId debe ser un número entero' })
    @Min(1, { message: 'El cicloLectivoId debe ser válido' })
    cicloLectivoId: number;

}