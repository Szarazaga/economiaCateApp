import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreatePatrulleroDTO } from './dto/create-patrullero.dto.js';
import { UpdatePatrulleroDTO } from './dto/update-patrullero.dto.js';

@Injectable()
export class PatrulleroService {
    constructor( private readonly prisma: PrismaService){}

    async create( dto: CreatePatrulleroDTO){
        
        const existingGroup = await this.prisma.grupo.findUnique({
            where: {
                id: dto.grupoId,
                deletedAt: null,
            }
        });

        if (!existingGroup){
            throw new NotFoundException(`No existe el grupo con id: '${dto.grupoId}'`)
        };

        const data = await this.prisma.patrullero.create( {data: dto}, );
    
        return {
            message: 'Patrullero creado exitosamente',
            data
        };
    };

    async findById(id: number){
        
        const data = await this.prisma.patrullero.findUnique({
            where: {
                id,
                deletedAt: null,
            }
        });

        if (!data){
            throw new NotFoundException(`No existe un patrullero con id: '${id}'`);
        };

        return {
            message: 'Patrullero encontrado',
            data
        };
    };

    async update(id: number, dto: UpdatePatrulleroDTO){

        // Existing patrullero validation
        const existingPatrullero = await this.prisma.patrullero.findUnique({
            where: {
                id,
                deletedAt: null,
            }
        });

        if (!existingPatrullero){
            throw new NotFoundException(`No existe un patrullero con id: '${id}'`);
        };

        // Existing grupo validation 
        const existingGrupo = await this.prisma.grupo.findUnique({
            where: {
                id: dto.grupoId,
                deletedAt: null,
            }
        });

        if (!existingGrupo){
            throw new NotFoundException(`No existe un grupo con id: '${dto.grupoId}'`)
        };

        // update patrullero
        await this.prisma.patrullero.update({
            where: {
                id,
                deletedAt: null,
            },
            data: dto
        });

        return {
            message: 'Patrullero actualizado exitosamente',
        }
    };

    async remove(id: number){
        
        const existing = await this.prisma.patrullero.findUnique({
            where: { 
                id,
                deletedAt: null,
            },
        });

        if (!existing){
            throw new NotFoundException(`No existe un patrullero con el id: '${id}'`);
        };

        await this.prisma.patrullero.update({
            where: { id, deletedAt: null },
            data: { deletedAt: new Date() }
        });
    
        return {
            message: `Patrullero '${existing.nombre}' eliminado exitosamente`
        };
    }
};
