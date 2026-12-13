import { BadRequestException, ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { Prisma } from '../generated/prisma/client.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateGrupoDTO } from './dto/create-grupo.dto.js';
import { GetGruposQueryDTO } from './dto/get-grupos-query.dto.js';
import { UpdateGrupoDTO } from './dto/update-grupo.dto.js';

@Injectable()
export class GrupoService {
    constructor(private readonly prisma: PrismaService){}

    // create grupo
    async create(dto: CreateGrupoDTO) {
        
        const existing = await this.prisma.grupo.findFirst({
            where: {
                nombre: dto.nombre,
                deletedAt: null,
            }
        });

        if (existing) {
        throw new ConflictException(`Ya existe un grupo con el nombre '${dto.nombre}'`);
        };

        const data = await this.prisma.grupo.create({ data: dto });
        
        return {
            message: 'Grupo creado exitosamente',
            data
        }
    
    };

    // find all grupos
    async findAll(query: GetGruposQueryDTO) {

        // Siempre excluir los grupos con soft delete, haya o no búsqueda.
        const where: Prisma.GrupoWhereInput = { deletedAt: null };

        if (query.search) {
            where.nombre = {
                startsWith: query.search,
                mode: 'insensitive',
            };
        }

        return this.prisma.grupo.findMany({
            where,
            orderBy: {
                nombre: 'asc',
            },
        });
}

    // find by id
    async findByID(id: number){

        const grupo = await this.prisma.grupo.findUnique({
            where: {
                id: id,
                deletedAt: null,
            },
        });

        if (!grupo) {
            throw new NotFoundException(`No se encontró un grupo con el id ${id}`);
        }

        return grupo;
    };

    // find its patrulleros
    async findPatrullerosByGrupoId(grupoId: number){

        // Validar que el grupo exista y no esté eliminado.
        const grupo = await this.prisma.grupo.findUnique({
            where: {
                id: grupoId,
                deletedAt: null,
            },
        });

        if (!grupo) {
            throw new NotFoundException(`No existe un grupo con el id: '${grupoId}'`);
        }

        const data = await this.prisma.patrullero.findMany({
            where: {
                grupoId,
                deletedAt: null,
            },
        });

        // Un grupo sin patrulleros devuelve [] 
        return {
            message: `Patrulleros pertenecientes al grupo con id '${grupoId}'`,
            data
        }
    };

    // update
    async update(id: number, dto: UpdateGrupoDTO){

        // Validar que el grupo exista y no esté eliminado.
        const grupo = await this.prisma.grupo.findUnique({
            where: {
                id,
                deletedAt: null,
            },
        });

        if (!grupo) {
            throw new NotFoundException(`No existe un grupo con el id: '${id}'`);
        }

        const nameInUse = await this.prisma.grupo.findFirst({
            where: {
                nombre: dto.nombre,
                deletedAt: null,
                id: { not: id },
            },
        });

        if (nameInUse) {
            throw new ConflictException(`El nombre ingresado ya está en uso '${dto.nombre}'`);
        }

        await this.prisma.grupo.update({
            where: {
                id,
            },
            data: dto,
        });

        return {
            message: 'Grupo actualizado exitosamente',
        };
    };
    
    async remove(id: number){

        const existing = await this.prisma.grupo.findUnique({
            where: { 
                id, 
                deletedAt: null
            },
        });

        if (!existing){
            throw new NotFoundException(`No existe un grupo con el id: '${id}'`);
        };

        const deletedAt = new Date();

        // Soft delete en cascada: grupo + sus patrulleros activos, de forma atómica.
        const [patrulleros] = await this.prisma.$transaction([
            this.prisma.patrullero.updateMany({
                where: {
                    grupoId: id,
                    deletedAt: null,
                },
                data: { deletedAt },
            }),
            this.prisma.grupo.update({
                where: { id },
                data: { deletedAt },
            }),
        ]);

        return {
            message: `Grupo '${existing.nombre}' eliminado exitosamente`,
            patrullerosEliminados: patrulleros.count,
        };
    }    
};
