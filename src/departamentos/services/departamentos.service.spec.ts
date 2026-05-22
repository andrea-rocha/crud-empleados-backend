import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { NotFoundException } from '@nestjs/common';
import { DepartamentosService } from './departamentos.service';
import { CreateDepartamentoDto } from '../dto/create-departamento.dto';
import { UpdateDepartamentoDto } from '../dto/update-departamento.dto';
import { Departamento } from '../entities/departamentos.entity';

describe('DepartamentosService', () => {
  let service: DepartamentosService;

  // ─── Datos de prueba ───────────────────────────────────────────────────────
  const mockDepartamento = {
    id: 1,
    nombre: 'Tecnología',
    ubicacion: 'Edificio A, Piso 3',
    empleados: [],
  } as unknown as Departamento;

  // ─── Mock del repositorio ──────────────────────────────────────────────────
  const mockRepository = {
    create: jest.fn(),
    save: jest.fn(),
    find: jest.fn(),
    findOne: jest.fn(),
    remove: jest.fn(),
  };

  // ─── Configuración del módulo de pruebas ───────────────────────────────────
  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        DepartamentosService,
        {
          provide: getRepositoryToken(Departamento),
          useValue: mockRepository,
        },
      ],
    }).compile();

    service = module.get<DepartamentosService>(DepartamentosService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  // ─── Test 1: el servicio existe ────────────────────────────────────────────
  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  // ─── create ────────────────────────────────────────────────────────────────
  describe('create', () => {
    it('debe crear y retornar un nuevo departamento', async () => {
      const createDto: CreateDepartamentoDto = {
        nombre: 'Tecnología',
        ubicacion: 'Edificio A, Piso 3',
      };

      mockRepository.create.mockReturnValue(mockDepartamento);
      mockRepository.save.mockResolvedValue(mockDepartamento);

      const result = await service.create(createDto);

      expect(mockRepository.create).toHaveBeenCalledWith(createDto);
      expect(mockRepository.save).toHaveBeenCalledWith(mockDepartamento);
      expect(result).toEqual(mockDepartamento);
    });
  });

  // ─── findAll ───────────────────────────────────────────────────────────────
  describe('findAll', () => {
    it('debe retornar un arreglo de departamentos con sus empleados', async () => {
      mockRepository.find.mockResolvedValue([mockDepartamento]);

      const result = await service.findAll();

      expect(mockRepository.find).toHaveBeenCalledWith();
      expect(result).toEqual([mockDepartamento]);
    });

    it('debe retornar un arreglo vacío si no hay departamentos', async () => {
      mockRepository.find.mockResolvedValue([]);

      const result = await service.findAll();

      expect(result).toEqual([]);
    });
  });

  // ─── findOne ───────────────────────────────────────────────────────────────
  describe('findOne', () => {
    it('debe retornar un departamento cuando existe el id', async () => {
      mockRepository.findOne.mockResolvedValue(mockDepartamento);

      const result = await service.findOne(1);

      expect(mockRepository.findOne).toHaveBeenCalledWith({
        where: { id: 1 },
        relations: ['empleados'],
      });
      expect(result).toEqual(mockDepartamento);
    });

    it('debe lanzar NotFoundException cuando el departamento no existe', async () => {
      mockRepository.findOne.mockResolvedValue(null);

      await expect(service.findOne(999)).rejects.toThrow(NotFoundException);
      await expect(service.findOne(999)).rejects.toThrow(
        'Departamento 999 no encontrado',
      );
    });
  });

  // ─── update ────────────────────────────────────────────────────────────────
  describe('update', () => {
    it('debe actualizar y retornar el departamento modificado', async () => {
      const updateDto: UpdateDepartamentoDto = {
        ubicacion: 'Edificio B, Piso 1',
      };
      const departamentoActualizado = {
        ...mockDepartamento,
        ubicacion: 'Edificio B, Piso 1',
      } as unknown as Departamento;

      mockRepository.findOne.mockResolvedValue(mockDepartamento);
      mockRepository.save.mockResolvedValue(departamentoActualizado);

      const result = await service.update(1, updateDto);

      expect(mockRepository.save).toHaveBeenCalled();
      expect(result.ubicacion).toBe('Edificio B, Piso 1');
    });

    it('debe lanzar NotFoundException si el departamento no existe', async () => {
      mockRepository.findOne.mockResolvedValue(null);

      await expect(service.update(999, {})).rejects.toThrow(NotFoundException);
    });
  });

  // ─── remove ────────────────────────────────────────────────────────────────
  describe('remove', () => {
    it('debe eliminar el departamento correctamente', async () => {
      mockRepository.findOne.mockResolvedValue(mockDepartamento);
      mockRepository.remove.mockResolvedValue(undefined);

      await service.remove(1);

      expect(mockRepository.remove).toHaveBeenCalledWith(mockDepartamento);
    });

    it('debe lanzar NotFoundException si el departamento no existe', async () => {
      mockRepository.findOne.mockResolvedValue(null);

      await expect(service.remove(999)).rejects.toThrow(NotFoundException);
    });
  });
});
