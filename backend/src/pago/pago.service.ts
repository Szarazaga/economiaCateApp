import { BadRequestException, ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreatePagoDTO } from './dto/create-pago.dto.js';
import { EstadoDePago } from '../generated/prisma/enums.js';
import { Decimal } from '@prisma/client/runtime/client';
import { Prisma } from '../generated/prisma/client.js';

@Injectable()
export class PagoService {
    constructor(private readonly prisma: PrismaService){}

    async create(dto: CreatePagoDTO){
        
        const currentYear = new Date().getUTCFullYear();
        const receivedMonto = new Prisma.Decimal(dto.montoTotal);

        return this.prisma.$transaction(async (tx) => {

            //validate patrullero
            const existingPatrullero = await tx.patrullero.findUnique({
                where: {
                    id: dto.patrulleroId,
                    deletedAt: null,
                },
                select: {
                    id: true,
                    tieneHermanos: true,
                },
            });

            if (!existingPatrullero){
                throw new NotFoundException('Patrullero no encontrado');
            }

            //validate cuotas
            const cuotas = await tx.cuota.findMany({
                where: {
                    id: {in: dto.cuotaIds},
                    deletedAt: null,
                },
                include: {
                    CicloLectivo: true,
                },
            });

            //validate all cuotas exist
            if (cuotas.length !== dto.cuotaIds.length){
                const foundIDs = new Set(cuotas.map( (c) => c.id ));
                const missingIDs = dto.cuotaIds.filter((id) => !foundIDs.has(id));

                throw new NotFoundException(`No existen las cuotas con id: ${missingIDs.join(', ')} `)
            }

            //validate right ciclo lectivo
            if (cuotas.some((c) => c.CicloLectivo.anio !== currentYear)){
                throw new BadRequestException('Solo se pueden pagar cuotas pertenecientes al año actual')
            }

            //validate that cuotas are not already paid
            const paidCuotas = await tx.detalleDePago.findMany({
                where: {
                    cuotaId: { in: dto.cuotaIds},
                    pago: {
                        patrulleroId: dto.patrulleroId,
                        estado: EstadoDePago.Activo,
                    },
                },
                select: {
                    cuotaId: true,
                },
            });

            if (paidCuotas.length > 0) {
                const paidIds = paidCuotas.map((c) => c.cuotaId);
                throw new ConflictException(`Las siguientes cuotas ya están pagadas: ${paidIds.join(', ')}`)

            }

            //validate expected monto
            
            const expectedMonto = cuotas.reduce((acc, cuota) => {

            const cuotaAmount = 
                existingPatrullero.tieneHermanos 
                ? cuota.montoConHermanos 
                : cuota.montoSinHermanos;

                return acc.plus(cuotaAmount); 
            }, new Prisma.Decimal(0));
        
            if (!receivedMonto.equals(expectedMonto)){
                throw new BadRequestException('El monto total no coincide con la suma del monto de las cuotas seleccionadas')
            
            }

            return tx.pago.create({
                data: {
                    montoTotal: receivedMonto,
                    patrulleroId: dto.patrulleroId,
                    tipoDePago: dto.tipoDePago,
                    DetalleDePago: {
                        create: cuotas.map((c) => ({
                            cuotaId: c.id, 
                            montoAbonado: existingPatrullero.tieneHermanos 
                            ? c.montoConHermanos
                            : c.montoSinHermanos,
                        })),
                    }
                },
            })
        });

    }
}
