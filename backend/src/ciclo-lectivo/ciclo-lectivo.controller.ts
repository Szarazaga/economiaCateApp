import { Body, Controller, Delete, Get, Param, ParseIntPipe, Post, Query } from '@nestjs/common';
import { CicloLectivoService } from './ciclo-lectivo.service.js';
import { CreateCicloLectivoDto } from './dto/create-ciclo-lectivo.dto.js';
import { Roles, UserHasPermission } from '@thallesp/nestjs-better-auth';
import { GetCicloLectivoQueryDTO } from './dto/get-ciclo-lectivo.dto.js';

@Controller('ciclo-lectivo')
export class CicloLectivoController {
  constructor(private readonly cicloLectivoService: CicloLectivoService) {}

  @Post()
  @UserHasPermission({ permission: { cicloLectivo: ['create'] }})
  create(@Body() createCicloLectivoDto: CreateCicloLectivoDto){
    return this.cicloLectivoService.create(createCicloLectivoDto);
  };

  @Get()
  @UserHasPermission({ permission: { cicloLectivo: ['read'] }})
  findAll(@Query() query: GetCicloLectivoQueryDTO ){
    return this.cicloLectivoService.findAll(query);
  };

  @Delete(':id')
  @UserHasPermission({ permission: { cicloLectivo: ['delete'] }})
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.cicloLectivoService.remove(id);
  };
}
