import { Controller, Post, Body, Get, Query, Param, ParseIntPipe, Patch, Delete } from '@nestjs/common';
import { GrupoService } from './grupo.service.js';
import { CreateGrupoDTO } from './dto/create-grupo.dto.js';
import { GetGruposQueryDTO } from './dto/get-grupos-query.dto.js';
import { UpdateGrupoDTO } from './dto/update-grupo.dto.js';
import { UserHasPermission } from '@thallesp/nestjs-better-auth';

// /api/grupo/

@Controller('grupo')
export class GrupoController {
  constructor(private readonly grupoService: GrupoService) {}

  @Post()
  @UserHasPermission({ permission: { grupo: ['create']}})
  createGrupo(@Body() createGrupoDTO: CreateGrupoDTO){
    return this.grupoService.create(createGrupoDTO)
  };

  @Get()
  @UserHasPermission({ permission: { grupo: ['read']}})
  findAll(@Query() query: GetGruposQueryDTO ){
    return this.grupoService.findAll(query)
  };

  @Get(':id')
  @UserHasPermission({ permission: { grupo: ['read']}})
  findByID(@Param('id', ParseIntPipe) id: number){
    return this.grupoService.findByID(id)
  };

  @UserHasPermission({ permission: { grupo: ['read']}})
   // GET api/v1/grupo/:id/patrulleros
  @Get(':id/patrulleros')
  getByGroup(@Param('id', ParseIntPipe) grupoId: number){
    return this.grupoService.findPatrullerosByGrupoId(grupoId);
  }; 

  @UserHasPermission({ permission: { grupo: ['update']}})
  @Patch(':id')
  updateGrupo(@Param('id', ParseIntPipe) id: number, @Body() updateGrupoDTO: UpdateGrupoDTO ){
    return this.grupoService.update(id, updateGrupoDTO)
  };

  @UserHasPermission({ permission: { grupo: ['delete']}})
  @Delete(':id')
  deleteGrupo(@Param('id', ParseIntPipe) id: number){
    return this.grupoService.remove(id)
  };
};
