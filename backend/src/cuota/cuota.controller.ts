import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post, Query } from '@nestjs/common';
import { CuotaService } from './cuota.service.js';
import { CreateCuotaDTO } from './dto/create-cuota.dto.js';
import { GetCuotaQueryDTO } from './dto/get-cuota-query.dto.js';
import { UpdateCuotaDTO } from './dto/update-cuota.dto.js';
import { UserHasPermission } from '@thallesp/nestjs-better-auth';
import { permission } from 'process';

@Controller('cuota')
export class CuotaController {
  constructor(private readonly cuotaService: CuotaService) {}

  @Post()
  @UserHasPermission({ permission: { cuota: ['create']}})
  create(@Body() createCuotaDTO: CreateCuotaDTO){

    return this.cuotaService.create(createCuotaDTO);
  };

  @UserHasPermission({ permission: { cuota: ['read']}})
  @Get()
  findAll(@Query() query: GetCuotaQueryDTO ){
    return this.cuotaService.findAll(query)
  };

  @UserHasPermission({ permission: { cuota: ['update']}})
  @Patch(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() updateCuotaDTO: UpdateCuotaDTO){
    return this.cuotaService.update(id, updateCuotaDTO);
  };

  @UserHasPermission({ permission: { cuota: ['delete']}})
  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number){
    return this.cuotaService.remove(id);
  };
}
