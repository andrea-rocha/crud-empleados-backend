import { ApiProperty } from '@nestjs/swagger';

export class CreateDepartamentoDto {
  @ApiProperty({
    example: 'Recursos Humanos',
    description: 'Nombre del departamento',
  })
  nombre: string;

  @ApiProperty({ example: 'cll falsa 123', description: 'Cargo del empleado' })
  ubicacion: string;
}
