import { Body, Controller, Post } from '@nestjs/common';
import { PatrulleroService } from './patrullero.service.js';
import { CreatePatrulleroDTO } from './dto/create-patrullero.dto.js';

@Controller('patrullero')
export class PatrulleroController {
  constructor(private readonly patrulleroService: PatrulleroService) {}

    // POST api/patrullero
    @Post()
    createPatrullero(@Body() createPatrulleroDTO: CreatePatrulleroDTO) {
      return true
    };
}
