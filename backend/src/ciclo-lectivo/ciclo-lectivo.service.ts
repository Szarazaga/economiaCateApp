import { BadRequestException, ConflictException, Injectable } from '@nestjs/common';
import { CreateCicloLectivoDto } from './dto/create-ciclo-lectivo.dto.js';
import { PrismaService } from '../prisma/prisma.service.js';

@Injectable()
export class CicloLectivoService {

    constructor( private readonly prisma: PrismaService){}

    async create(dto: CreateCicloLectivoDto){

        if (dto.fechaInicio >= dto.fechaFin) {
            throw new BadRequestException('La fecha de inicio debe ser anterior a la fecha de fin');
        };

        const existing = await this.prisma.db.orm.public.CicloLectivo.where({ anio: dto.anio }).first();

        if (existing){
            throw new ConflictException(`Ya existe un cicloLectivo para el año: '${dto.anio}'`);
        };

        const data = await this.prisma.db.orm.public.CicloLectivo.create(dto);
        return {
            message: 'Ciclo Lectivo creado exitosamente', 
            data
        };
    };
}
