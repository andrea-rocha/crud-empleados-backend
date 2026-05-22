import { Test, TestingModule } from '@nestjs/testing';
import { DepartamentosController } from './departamentos.controller';
import { DepartamentosService } from '../services/departamentos.service';

describe('DepartamentosController', () => {
  let controller: DepartamentosController;

  const mockDepartamentosService = {
    create: jest.fn(),
    findAll: jest.fn(),
    findOne: jest.fn(),
    update: jest.fn(),
    remove: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [DepartamentosController],
      providers: [
        { provide: DepartamentosService, useValue: mockDepartamentosService },
      ],
    }).compile();

    controller = module.get<DepartamentosController>(DepartamentosController);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
