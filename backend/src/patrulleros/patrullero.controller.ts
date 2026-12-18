import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post } from '@nestjs/common';
import { PatrulleroService } from './patrullero.service.js';
import { CreatePatrulleroDTO } from './dto/create-patrullero.dto.js';
import { UpdatePatrulleroDTO } from './dto/update-patrullero.dto.js';
import { UserHasPermission } from '@thallesp/nestjs-better-auth';

@Controller('patrullero')
export class PatrulleroController {
  constructor(private readonly patrulleroService: PatrulleroService) {}

    // POST api/v1/patrullero
    @Post()
    @UserHasPermission({ permission: { patrullero: ['create']}})
    create(@Body() createPatrulleroDTO: CreatePatrulleroDTO) {
      
      return this.patrulleroService.create(createPatrulleroDTO)
    };

     // GET api/v1/patrullero/:id
    @Get(':id')
    @UserHasPermission({ permission: { patrullero: ['read']}})
    findById(@Param('id', ParseIntPipe) id: number ) {
      
      return this.patrulleroService.findById(id);
    };

    // PATCH api/v1/patrullero/:id
    
    @Patch(':id')
    @UserHasPermission({ permission: { patrullero: ['update']}})
    update(@Param('id', ParseIntPipe) id: number, @Body() updatePatrulleroDTO: UpdatePatrulleroDTO){
      return this.patrulleroService.update(id, updatePatrulleroDTO);
    };

    @UserHasPermission({ permission: { patrullero: ['delete']}})
    @Delete(':id')
    delete(@Param('id', ParseIntPipe) id: number){
      return this.patrulleroService.remove(id);
    };
};
