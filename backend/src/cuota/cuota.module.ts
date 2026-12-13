import { Module } from '@nestjs/common';
import { CuotaService } from './cuota.service.js';
import { CuotaController } from './cuota.controller.js';

@Module({
  controllers: [CuotaController],
  providers: [CuotaService],
})
export class CuotaModule {}
