import { Body, Controller, Post } from '@nestjs/common';
import { CicloLectivoService } from './ciclo-lectivo.service.js';
import { CreateCicloLectivoDto } from './dto/create-ciclo-lectivo.dto.js';

@Controller('ciclo-lectivo')
export class CicloLectivoController {
  constructor(private readonly cicloLectivoService: CicloLectivoService) {}

  // Post /api/v1/ciclo-lectivo
  @Post()
  create(@Body() createCicloLectivoDto: CreateCicloLectivoDto){
    
    return this.cicloLectivoService.create(createCicloLectivoDto);
  }
}
