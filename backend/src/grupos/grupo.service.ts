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

        return this.prisma.db.orm.public.Grupo.create(dto);
    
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

    // update
    async update(id: number, dto: UpdateGrupoDTO){

        const existing = await this.prisma.db.orm.public.Grupo.where((g) => g.nombre.ilike(dto.nombre)).first();

        if (existing) {
        throw new ConflictException(`El nombre ingresado ya está en uso '${dto.nombre}'`);
        };

        this.prisma.db.orm.public.Grupo.where({id}).update(dto);

        return {
            message: 'Grupo actualizado con éxito',
        };
    };
};
