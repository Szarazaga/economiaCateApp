import { Test, TestingModule } from '@nestjs/testing';
import { CuotaController } from './cuota.controller.js';
import { CuotaService } from './cuota.service.js';

describe('CuotaController', () => {
  let controller: CuotaController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [CuotaController],
      providers: [CuotaService],
    }).compile();

    controller = module.get<CuotaController>(CuotaController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
