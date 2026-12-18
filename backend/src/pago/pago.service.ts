import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreatePagoDTO } from './dto/create-pago.dto.js';
import { EstadoDePago } from '../generated/prisma/enums.js';

@Injectable()
export class PagoService {
    constructor(private readonly prisma: PrismaService){}

    async create(dto: CreatePagoDTO){
        
        //validate patrullero
        const existingPatrullero = await this.prisma.patrullero.findUnique({
            where: {
                id: dto.patrulleroId,
            }
        })

        if (!existingPatrullero){
            throw new NotFoundException
        };

        //find pending cuotas when they doesn't come in the dto
        if (!dto.cuotaIds) {
            
            const currentYear = new Date().getUTCFullYear();
            const startOfYear = new Date(Date.UTC(currentYear, 0, 1)); // 2026-01-01T00:00:00.000Z
            const startOfNextYear = new Date(Date.UTC(currentYear + 1, 0, 1)); // 2027-01-01T00:00:00.000Z

            const pendingCuotas = await this.prisma.pago.findMany({
                where: {
                    patrulleroId: dto.patrulleroId,
                    estado: EstadoDePago.Activo,
                    fecha: {
                        gte: startOfYear,
                        lt: startOfNextYear,
                    },
                },
                include: {
                    DetalleDePago: {
                        select: { 
                            cuotaId:true, 
                        }, 
                    } 
                },
                orderBy: { fecha: 'desc' },
            });
        }
    };




}
