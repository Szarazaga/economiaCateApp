import { IsNotEmpty, IsString, MaxLength } from 'class-validator';
import { Transform } from 'class-transformer';

export class CreateGrupoDTO{
    
    @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
    @IsString()
    @IsNotEmpty({ message: 'El nombre del grupo es obligatorio' })
    @MaxLength(100)
    nombre: string;
}

