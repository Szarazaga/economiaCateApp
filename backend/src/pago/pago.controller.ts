import { Body, Controller, Post } from '@nestjs/common';
import { PagoService } from './pago.service.js';
import { UserHasPermission } from '@thallesp/nestjs-better-auth';

@Controller('pago')
export class PagoController {
  constructor(private readonly pagoService: PagoService) {}

  @Post()
  @UserHasPermission({ permission: { pago: ['create']}})
  async createPago(@Body() createPagoDto: any) {
    return this.pagoService.create(createPagoDto);
  }
}
