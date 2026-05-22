import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DepartamentosModule } from './departamentos/departamentos.module';
import { EmpleadoModule } from './empleados/empleado.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'postgres',
      password: 'secret',
      database: 'empleados_db',
      autoLoadEntities: true,
      synchronize: true,
    }),
    DepartamentosModule,
    EmpleadoModule,
  ],
})
export class AppModule {}
