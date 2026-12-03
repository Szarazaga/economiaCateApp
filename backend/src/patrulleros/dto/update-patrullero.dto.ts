import { IsBoolean, IsInt, IsNotEmpty, IsString, MaxLength, Min } from 'class-validator';
import { Transform } from 'class-transformer';

export class UpdatePatrulleroDTO{
  
    @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
    @IsString()
    @MaxLength(100)
    nombre: string;

    @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
    @IsString()
    apellido: string;

    @IsInt({ message: 'El grupoId debe ser un número entero' })
    @Min(1, { message: 'El grupoId debe ser válido' })
    grupoId: number;
    
    @IsBoolean({ message: 'Tiene hermanos debe ser boolean'})
    tieneHermanos: boolean; 
}