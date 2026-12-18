import { ArrayNotEmpty, ArrayUnique, IsArray, IsDecimal, IsEnum, IsInt, IsNotEmpty, IsOptional, Min } from "class-validator";
import { TipoDePago } from "../../generated/prisma/enums.js";

export class CreatePagoDTO{

    @IsNotEmpty()
    @IsDecimal({ decimal_digits: '0,2' })
    montoTotal: string;

    @IsNotEmpty()
    @IsInt({ message: 'El patrulleroId debe ser un número entero' })
    @Min(1, { message: 'El patrulleroId debe ser válido' })
    patrulleroId: number;

    @IsNotEmpty()
    @IsEnum(TipoDePago)
    tipoDePago: TipoDePago;

    @IsNotEmpty()
    @ArrayNotEmpty()
    @IsArray({ message: 'cuotaIds debe ser un array de números' })
    @ArrayUnique({ message: 'No podés repetir el mismo cuotaId' })
    @IsInt({ each: true, message: 'Cada cuotaId debe ser un número entero' })
    @Min(1, { each: true, message: 'Cada cuotaId debe ser válido' })
    cuotaIds: number[];

};