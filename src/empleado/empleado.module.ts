import { Module } from '@nestjs/common';
import { EmpleadoService } from './empleado.service';
import { EmpleadoController } from './empleado.controller';
import { Empleado } from './entities/empleado.entity';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DepartamentoModule } from 'src/departamento/departamento.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([Empleado]),
    DepartamentoModule,
  ],
  controllers: [EmpleadoController],
  providers: [EmpleadoService],
})
export class EmpleadoModule {}
