import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateEmpleadoDto {
  @ApiProperty({
    example: 'Juan Perez',
    description: 'Nombre completo del empleado',
  })
  nombre: string;

  @ApiProperty({
    example: 'Desarrollador Backend',
    description: 'Cargo del empleado',
  })
  cargo: string;

  @ApiProperty({ example: 3500000, description: 'Salario del empleado' })
  salario: number;

  @ApiPropertyOptional({
    example: 1,
    description: 'ID del departamento al que esta asociado el empleado',
  })
  departamentoId?: number;
}
