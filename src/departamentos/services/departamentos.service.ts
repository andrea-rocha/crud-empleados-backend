import { Injectable, NotFoundException } from '@nestjs/common';
import { Departamento } from '../entities/departamentos.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateDepartamentoDto } from '../dto/create-departamento.dto';
import { UpdateDepartamentoDto } from '../dto/update-departamento.dto';

@Injectable()
export class DepartamentosService {
  constructor(
    @InjectRepository(Departamento)
    private readonly departamentoRepository: Repository<Departamento>,
  ) {}

  create(CreateDepartamentoDto: CreateDepartamentoDto): Promise<Departamento> {
    const departamento = this.departamentoRepository.create(
      CreateDepartamentoDto,
    );
    return this.departamentoRepository.save(departamento);
  }

  findAll(): Promise<Departamento[]> {
    return this.departamentoRepository.find();
  }

  async findOne(id: number): Promise<Departamento> {
    const departamento = await this.departamentoRepository.findOne({
      where: { id },
      relations: ['empleados'],
    });
    if (!departamento) {
      throw new NotFoundException(`Departamento ${id} no encontrado`);
    }
    return departamento;
  }

  async update(
    id: number,
    updateDepartamentoDto: UpdateDepartamentoDto,
  ): Promise<Departamento> {
    const departamento = await this.findOne(id);
    Object.assign(departamento, updateDepartamentoDto);
    return this.departamentoRepository.save(departamento);
  }

  async remove(id: number): Promise<void> {
    const departamento = await this.findOne(id);
    await this.departamentoRepository.remove(departamento);
  }
}
