import { BadRequestException, ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateCicloLectivoDto } from './dto/create-ciclo-lectivo.dto.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { Prisma } from '../generated/prisma/browser.js';
import { GetCicloLectivoQueryDTO } from './dto/get-ciclo-lectivo.dto.js';

@Injectable()
export class CicloLectivoService {

    constructor( private readonly prisma: PrismaService){}

    async create(dto: CreateCicloLectivoDto){

        if (dto.fechaInicio >= dto.fechaFin) {
            throw new BadRequestException('La fecha de inicio debe ser anterior a la fecha de fin');
        };

        const existing = await this.prisma.cicloLectivo.findFirst({
            where: {
                anio: dto.anio, 
                deletedAt: null
            }
        });

        if (existing){
            throw new ConflictException(`Ya existe un cicloLectivo para el año: '${dto.anio}'`);
        };

        const data = await this.prisma.cicloLectivo.create({
            data: dto
        });
        
        return {
            message: 'Ciclo Lectivo creado exitosamente', 
            data
        };
    };

    async findAll(query: GetCicloLectivoQueryDTO) {
        const where: Prisma.CicloLectivoWhereInput = { deletedAt: null };

        if (query.anio !== undefined) {
            where.anio = query.anio;
        }

        return this.prisma.cicloLectivo.findMany({
            where,
            orderBy: { anio: 'desc' },
            });
    }
    
    async remove(id: number){
        const existing = await this.prisma.cicloLectivo.findUnique({
            where: { 
                id, 
                deletedAt: null
            },
        });

        if (!existing){
            throw new NotFoundException(`No existe un cicloLectivo con el id: '${id}'`);
        };

        await this.prisma.cicloLectivo.update({
            where: { id },
            data: { deletedAt: new Date() },
        });

        return {
            message: `Ciclo Lectivo '${existing.anio}' eliminado exitosamente`
        };
    }
}
