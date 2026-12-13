import { PartialType } from '@nestjs/mapped-types';
import { CreateCuotaDTO } from './create-cuota.dto.js';

// Todos los campos de CreateCuotaDTO pasan a ser opcionales.
export class UpdateCuotaDTO extends PartialType(CreateCuotaDTO) {}
