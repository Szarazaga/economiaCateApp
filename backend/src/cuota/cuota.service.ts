import { BadRequestException, ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { Prisma } from '../generated/prisma/client.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateCuotaDTO } from './dto/create-cuota.dto.js';
import { GetCuotaQueryDTO } from './dto/get-cuota-query.dto.js';
import { UpdateCuotaDTO } from './dto/update-cuota.dto.js';

@Injectable()
export class CuotaService {

    constructor( private readonly prisma: PrismaService){}
    
    async create(dto: CreateCuotaDTO){

        if (dto.montoConHermanos > dto.montoSinHermanos){
            throw new BadRequestException('El monto con hermanos no puede ser mayor al monto sin hermanos')
        };

        const existingCicloLectivo = await this.prisma.cicloLectivo.findFirst({
            where: { 
                id: dto.cicloLectivoId,
                deletedAt: null,
            }
        })

        if (!existingCicloLectivo){
            throw new NotFoundException(`No se encontró un ciclo lectivo con el id '${ dto.cicloLectivoId }'`)
        };

        const existingCuota = await this.prisma.cuota.findFirst({
            where: {
                cicloLectivoId: dto.cicloLectivoId,
                mes: dto.mes,
                deletedAt: null,
            },
        })

        if (existingCuota){
            throw new ConflictException(`Ya existe una cuota para el mes '${dto.mes}' perteneciente a dicho ciclo lectivo`)
        };

        try {
            const data = await this.prisma.cuota.create({
                data: dto
            })

            return {
                message: 'Cuota creada exitosamente',
                data
            };
        } catch (error) {
            // Si dos requests pasan el chequeo a la vez, el índice único parcial
            // (que solo cubre filas con deletedAt NULL) rechaza la segunda con P2002.
            if (
                error instanceof Prisma.PrismaClientKnownRequestError &&
                error.code === 'P2002'
            ) {
                throw new ConflictException(`Ya existe una cuota para el mes '${dto.mes}' perteneciente a dicho ciclo lectivo`)
            }

            throw error;
        }

    };

    async findAll(query: GetCuotaQueryDTO){

        const where: Prisma.CuotaWhereInput = { deletedAt: null };

        if (query.cicloLectivoId !== undefined) {
            where.cicloLectivoId = query.cicloLectivoId;
        }

        if (query.mes !== undefined) {
            where.mes = query.mes;
        }

        return this.prisma.cuota.findMany({
            where,
            orderBy: [
                { CicloLectivo: { anio: 'desc' } },
                { mes: 'asc' },
            ],
            include: {
                CicloLectivo: {
                    select: { id: true, anio: true },
                },
            },
        });
    };

    async update(id: number, dto: UpdateCuotaDTO){

        const existing = await this.prisma.cuota.findFirst({
            where: {
                id,
                deletedAt: null,
            },
        });

        if (!existing){
            throw new NotFoundException(`No existe una cuota con el id: '${id}'`);
        };

        const pagosAsociados = await this.prisma.detalleDePago.count({
            where: { cuotaId: id },
        });

        if (pagosAsociados > 0){
            throw new ConflictException(
                `No se puede actualizar la cuota porque tiene ${pagosAsociados} pago(s) asociado(s)`
            );
        };

        const montoConHermanos = dto.montoConHermanos ?? Number(existing.montoConHermanos);
        const montoSinHermanos = dto.montoSinHermanos ?? Number(existing.montoSinHermanos);

        if (montoConHermanos > montoSinHermanos){
            throw new BadRequestException('El monto con hermanos no puede ser mayor al monto sin hermanos')
        };

        const cicloLectivoId = dto.cicloLectivoId ?? existing.cicloLectivoId;
        const mes = dto.mes ?? existing.mes;

        if (dto.cicloLectivoId !== undefined && dto.cicloLectivoId !== existing.cicloLectivoId){
            const existingCicloLectivo = await this.prisma.cicloLectivo.findFirst({
                where: {
                    id: dto.cicloLectivoId,
                    deletedAt: null,
                },
            });

            if (!existingCicloLectivo){
                throw new NotFoundException(`No se encontró un ciclo lectivo con el id '${dto.cicloLectivoId}'`)
            };
        }

        if (dto.mes !== undefined || dto.cicloLectivoId !== undefined){
            const duplicate = await this.prisma.cuota.findFirst({
                where: {
                    cicloLectivoId,
                    mes,
                    deletedAt: null,
                    id: { not: id },
                },
            });

            if (duplicate){
                throw new ConflictException(`Ya existe una cuota para el mes '${mes}' perteneciente a dicho ciclo lectivo`)
            };
        }

        try {
            await this.prisma.cuota.update({
                where: { id },
                data: dto,
            });
        } catch (error) {
            // Carrera con otra request: el índice único parcial rechaza el duplicado.
            if (
                error instanceof Prisma.PrismaClientKnownRequestError &&
                error.code === 'P2002'
            ) {
                throw new ConflictException(`Ya existe una cuota para el mes '${mes}' perteneciente a dicho ciclo lectivo`)
            }

            throw error;
        }

        return {
            message: 'Cuota actualizada exitosamente',
        };
    };

    async remove(id: number){

        const existing = await this.prisma.cuota.findFirst({
            where: {
                id,
                deletedAt: null,
            },
        });

        if (!existing){
            throw new NotFoundException(`No existe una cuota con el id: '${id}'`);
        };

        const pagosAsociados = await this.prisma.detalleDePago.count({
            where: { cuotaId: id },
        });

        if (pagosAsociados > 0){
            throw new ConflictException(
                `No se puede eliminar la cuota porque tiene ${pagosAsociados} pago(s) asociado(s)`
            );
        };

        await this.prisma.cuota.update({
            where: { id },
            data: { deletedAt: new Date() },
        });

        return {
            message: `Cuota del mes '${existing.mes}' eliminada exitosamente`
        };
    };

};
