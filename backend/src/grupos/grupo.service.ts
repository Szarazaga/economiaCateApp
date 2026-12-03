import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateGrupoDTO } from './dto/create-grupo.dto.js';
import { GetGruposQueryDTO } from './dto/get-grupos-query.dto.js';
import { UpdateGrupoDTO } from './dto/update-grupo.dto.js';

@Injectable()
export class GrupoService {
    constructor(private readonly prisma: PrismaService){}

    // create grupo
    async create(dto: CreateGrupoDTO) {
        const existing = await this.prisma.db.orm.public.Grupo.where((g) => g.nombre.ilike(dto.nombre)).first();

        if (existing) {
        throw new ConflictException(`Ya existe un grupo con el nombre '${dto.nombre}'`);
        };

        const data = await this.prisma.db.orm.public.Grupo.create(dto);
        return {
            message: 'Grupo creado exitosamente',
            data
        }
    
    };

    // find all grupos
    async findAll(query: GetGruposQueryDTO) {
        let builder = this.prisma.db.orm.public.Grupo;

        if (query.search) {
            builder = builder.where((g) => g.nombre.ilike(`${query.search}%`));
        }

        return builder.orderBy((g) => g.nombre.asc()).all();
    };

    // find by id
    async findByID(id: number){
        const grupo = await this.prisma.db.orm.public.Grupo
        .where((g) => g.id.eq(id))
        .first();

        if (!grupo) {
            throw new NotFoundException(`No se encontró un grupo con el id ${id}`);
        }

        return grupo;
    };

    // find its patrulleros
    async findPatrullerosByGrupoId(grupoId: number){
        const data = await this.prisma.db.orm.public.Patrullero.where({ grupoId: grupoId}).all();

        if (!data){
            throw new NotFoundException(`No se encontraron patrulleros pertenecientes al grupo de id: '${grupoId}'`);
        };
        
        return {
            message: `Patrulleros pertenecientes al grupo con id '${grupoId}'`,
            data
        }
    };

    // update
    async update(id: number, dto: UpdateGrupoDTO){

        const existing = await this.prisma.db.orm.public.Grupo.where((g) => g.nombre.ilike(dto.nombre)).first();

        if (existing) {
        throw new ConflictException(`El nombre ingresado ya está en uso '${dto.nombre}'`);
        };

        this.prisma.db.orm.public.Grupo.where({id}).update(dto);

        return {
            message: 'Grupo actualizado exitosamente',
        };
    };
};
