import { Body, Controller, Post } from '@nestjs/common';
import { PagoService } from './pago.service.js';
import { UserHasPermission } from '@thallesp/nestjs-better-auth';
import { CreatePagoDTO } from './dto/create-pago.dto.js';

@Controller('pago')
export class PagoController {
  constructor(private readonly pagoService: PagoService) {}

  @Post()
  @UserHasPermission({ permission: { pago: ['create']}})
  async createPago(@Body() createPagoDto: CreatePagoDTO) {
    return this.pagoService.create(createPagoDto);
  }
}
