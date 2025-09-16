import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateDepartamentoDto } from './dto/create-departamento.dto';
import { UpdateDepartamentoDto } from './dto/update-departamento.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Departamento } from './entities/departamento.entity';
import { Repository } from 'typeorm';

@Injectable()
export class DepartamentoService {
  constructor(
    @InjectRepository(Departamento)
      private readonly departamentoRepository: Repository<Departamento>,
    ) {}
  
  async create(createDepartamentoDto: CreateDepartamentoDto): Promise<Departamento> {
    const existingDepartamento = await this.departamentoRepository.findOne({
      where: { nombre: createDepartamentoDto.nombre },
    });

    if (existingDepartamento) {
      throw new ConflictException(`Ya existe un departamento con el nombre "${createDepartamentoDto.nombre}"`);
    }

    const departamento = this.departamentoRepository.create(createDepartamentoDto);
      return await this.departamentoRepository.save(departamento);
    }

    async findAll(): Promise<Departamento[]> {
      return await this.departamentoRepository.find({
        relations: ['empleados'],
      });
    }

    async findOne(id: number): Promise<Departamento> {
      const departamento = await this.departamentoRepository.findOne({
        where: { id },
        relations: ['empleados'],
      });

      if (!departamento) {
        throw new NotFoundException(`Departamento con ID ${id} no encontrado`);
      }

      return departamento;
    }

    async update(id: number, updateDepartamentoDto: UpdateDepartamentoDto): Promise<Departamento> {
      const departamento = await this.findOne(id);

      if (updateDepartamentoDto.nombre && updateDepartamentoDto.nombre !== departamento.nombre) {
        const existingDepartamento = await this.departamentoRepository.findOne({
          where: { nombre: updateDepartamentoDto.nombre },
        });

        if (existingDepartamento) {
          throw new ConflictException(`Ya existe un departamento con el nombre "${updateDepartamentoDto.nombre}"`);
        }
      }

      await this.departamentoRepository.update(id, updateDepartamentoDto);
      return await this.findOne(id);
    }

    async remove(id: number): Promise<void> {
      const departamento = await this.findOne(id);
      await this.departamentoRepository.remove(departamento);
    }
}
