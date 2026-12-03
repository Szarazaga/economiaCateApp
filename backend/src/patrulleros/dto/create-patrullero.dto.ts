import { IsNotEmpty, IsString, MaxLength, IsInt, Min, IsBoolean } from 'class-validator';
import { Transform } from 'class-transformer';

export class CreatePatrulleroDTO {

    @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
    @IsString()
    @IsNotEmpty({ message: 'El nombre del patrullero es obligatorio' })
    @MaxLength(100)
    nombre: string;

    @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
    @IsString()
    @IsNotEmpty({ message: 'El apellido es obligatorio' })
    apellido: string;

    @IsInt({ message: 'El grupoId debe ser un número entero' })
    @Min(1, { message: 'El grupoId debe ser válido' })
    grupoId: number;
    
    @IsBoolean({ message: 'Tiene hermanos debe ser boolean'})
    tieneHermanos: boolean; 
    
}