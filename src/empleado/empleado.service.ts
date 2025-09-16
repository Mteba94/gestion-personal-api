import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateEmpleadoDto } from './dto/create-empleado.dto';
import { UpdateEmpleadoDto } from './dto/update-empleado.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Empleado } from './entities/empleado.entity';
import { Repository } from 'typeorm';
import { DepartamentoService } from 'src/departamento/departamento.service';

@Injectable()
export class EmpleadoService {
  constructor(
    @InjectRepository(Empleado)
    private readonly empleadoRepository: Repository<Empleado>,
    private readonly departamentoService: DepartamentoService,
  ) {}

  async create(createEmpleadoDto: CreateEmpleadoDto): Promise<Empleado> {
    const departamento = await this.departamentoService.findOne(createEmpleadoDto.departamentoId);
    if (!departamento) {
      throw new NotFoundException(`Departamento con ID ${createEmpleadoDto.departamentoId} no encontrado`);
    }

    if (createEmpleadoDto.email) {
      const existingEmpleado = await this.empleadoRepository.findOne({
        where: { email: createEmpleadoDto.email },
      });
      if (existingEmpleado) {
        throw new ConflictException(`Ya existe un empleado con el email "${createEmpleadoDto.email}"`);
      }
    }

    const empleado = this.empleadoRepository.create(createEmpleadoDto);
    return await this.empleadoRepository.save(empleado);
  }

  // Modificado para buscar solo empleados no eliminados
  async findAll(): Promise<Empleado[]> {
    return await this.empleadoRepository.find({
      where: { activo: true },
      relations: ['departamento'],
    });
  }

  async findOne(id: number): Promise<Empleado> {
    const empleado = await this.empleadoRepository.findOne({
      where: { id, activo: true },
      relations: ['departamento'],
    });

    if (!empleado) {
      throw new NotFoundException(`Empleado con ID ${id} no encontrado`);
    }

    return empleado;
  }

  async update(id: number, updateEmpleadoDto: UpdateEmpleadoDto): Promise<Empleado> {
    const empleado = await this.findOne(id);

    if (updateEmpleadoDto.departamentoId && updateEmpleadoDto.departamentoId !== empleado.departamentoId) {
      await this.departamentoService.findOne(updateEmpleadoDto.departamentoId);
    }
    
    if (updateEmpleadoDto.email && updateEmpleadoDto.email !== empleado.email) {
      const existingEmpleado = await this.empleadoRepository.findOne({
        where: { email: updateEmpleadoDto.email },
      });
      if (existingEmpleado) {
        throw new ConflictException(`Ya existe un empleado con el email "${updateEmpleadoDto.email}"`);
      }
    }

    await this.empleadoRepository.update(id, updateEmpleadoDto);
    return await this.findOne(id);
  }

  async remove(id: number): Promise<void> {
    const empleado = await this.findOne(id);

    empleado.activo = false;

    await this.empleadoRepository.save(empleado);
  }
}
