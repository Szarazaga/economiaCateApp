import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreatePatrulleroDTO } from './dto/create-patrullero.dto.js';
import { UpdatePatrulleroDTO } from './dto/update-patrullero.dto.js';

@Injectable()
export class PatrulleroService {
    constructor( private readonly prisma: PrismaService){}

    async create( dto: CreatePatrulleroDTO){
        const existingGroup = await this.prisma.db.orm.public.Grupo.where((g) => g.id.eq(dto.grupoId)).first();

        if (!existingGroup){
            throw new NotFoundException(`No existe el grupo con id: '${dto.grupoId}'`)
        };

        const data = await this.prisma.db.orm.public.Patrullero.create(dto);
        return {
            message: 'Patrullero creado exitosamente',
            data
        };
    };

    async findById(id: number){
        const data = await this.prisma.db.orm.public.Patrullero.where({id}).first();
        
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
        const existingPatrullero = await this.prisma.db.orm.public.Patrullero.where({id}).first();

        if (!existingPatrullero){
            throw new NotFoundException(`No existe un patrullero con id: '${id}'`);
        };

        // Existing grupo validation 
        const existingGrupo = await this.prisma.db.orm.public.Grupo.where({id: dto.grupoId}).first();

        if (!existingGrupo){
            throw new NotFoundException(`No existe un grupo con id: '${dto.grupoId}'`)
        };

        // update patrullero
        await this.prisma.db.orm.public.Patrullero.where({id}).update(dto);

        return {
            message: 'Patrullero actualizado exitosamente',
        }
    };
};
