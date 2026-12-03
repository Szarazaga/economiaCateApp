import { Module } from '@nestjs/common';
import { CicloLectivoService } from './ciclo-lectivo.service.js';
import { CicloLectivoController } from './ciclo-lectivo.controller.js';

@Module({
  controllers: [CicloLectivoController],
  providers: [CicloLectivoService],
})
export class CicloLectivoModule {}
