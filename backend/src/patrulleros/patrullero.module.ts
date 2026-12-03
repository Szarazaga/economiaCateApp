import { Module } from '@nestjs/common';
import { PatrulleroService } from './patrullero.service.js';
import { PatrulleroController } from './patrullero.controller.js';

@Module({
  controllers: [PatrulleroController],
  providers: [PatrulleroService],
})
export class PatrulleroModule {}
