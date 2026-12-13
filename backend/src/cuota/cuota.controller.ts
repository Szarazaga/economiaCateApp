import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post, Query } from '@nestjs/common';
import { CuotaService } from './cuota.service.js';
import { CreateCuotaDTO } from './dto/create-cuota.dto.js';
import { GetCuotaQueryDTO } from './dto/get-cuota-query.dto.js';
import { UpdateCuotaDTO } from './dto/update-cuota.dto.js';

@Controller('cuota')
export class CuotaController {
  constructor(private readonly cuotaService: CuotaService) {}

  @Post()
  create(@Body() createCuotaDTO: CreateCuotaDTO){

    return this.cuotaService.create(createCuotaDTO);
  };

  @Get()
  findAll(@Query() query: GetCuotaQueryDTO ){
    return this.cuotaService.findAll(query)
  };

  @Patch(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() updateCuotaDTO: UpdateCuotaDTO){
    return this.cuotaService.update(id, updateCuotaDTO);
  };

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number){
    return this.cuotaService.remove(id);
  };
}
