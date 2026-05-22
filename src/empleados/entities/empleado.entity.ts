import { Departamento } from '../../departamentos/entities/departamentos.entity';
import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';

@Entity('empleados')
export class Empleado {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 100 })
  nombre: string;

  @Column({ length: 100 })
  cargo: string;

  @Column({ type: 'numeric', precision: 10, scale: 2 })
  salario: number;

  @Column({ name: 'departamento_id', nullable: true })
  departamentoId: number;

  @ManyToOne(() => Departamento, (departamento) => departamento.empleados, {
    nullable: true,
    onDelete: 'SET NULL',
  })
  @JoinColumn({ name: 'departamento_id' })
  departamento: Departamento;
}
