import { Controller, Get, Post, Body, Patch, Param, Delete, ParseIntPipe, Put } from '@nestjs/common';
import { EmpleadoService } from './empleado.service';
import { CreateEmpleadoDto } from './dto/create-empleado.dto';
import { UpdateEmpleadoDto } from './dto/update-empleado.dto';
import { ApiOperation, ApiParam, ApiResponse } from '@nestjs/swagger';
import { Empleado } from './entities/empleado.entity';

@Controller('empleado')
export class EmpleadoController {
  constructor(private readonly empleadoService: EmpleadoService) {}

  @Post()
  @ApiOperation({ summary: 'Crear un nuevo empleado' })
  @ApiResponse({ status: 201, description: 'Empleado creado exitosamente.', type: Empleado })
  @ApiResponse({ status: 404, description: 'Departamento no encontrado.' })
  @ApiResponse({ status: 409, description: 'El email ya está en uso.' })
  create(@Body() createEmpleadoDto: CreateEmpleadoDto): Promise<Empleado> {
    return this.empleadoService.create(createEmpleadoDto);
  }

  @Get()
  @ApiOperation({ summary: 'Obtener todos los empleados' })
  @ApiResponse({ status: 200, description: 'Lista de empleados obtenida exitosamente.', type: [Empleado] })
  findAll(): Promise<Empleado[]> {
    return this.empleadoService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener un empleado por ID' })
  @ApiParam({ name: 'id', description: 'ID del empleado' })
  @ApiResponse({ status: 200, description: 'Empleado encontrado.', type: Empleado })
  @ApiResponse({ status: 404, description: 'Empleado no encontrado.' })
  findOne(@Param('id', ParseIntPipe) id: number): Promise<Empleado> {
    return this.empleadoService.findOne(id);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Actualizar un empleado' })
  @ApiParam({ name: 'id', description: 'ID del empleado' })
  @ApiResponse({ status: 200, description: 'Empleado actualizado exitosamente.', type: Empleado })
  @ApiResponse({ status: 404, description: 'Empleado o departamento no encontrado.' })
  @ApiResponse({ status: 409, description: 'El email ya está en uso.' })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateEmpleadoDto: UpdateEmpleadoDto,
  ): Promise<Empleado> {
    return this.empleadoService.update(id, updateEmpleadoDto);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Eliminar un empleado' })
  @ApiParam({ name: 'id', description: 'ID del empleado' })
  @ApiResponse({ status: 200, description: 'Empleado eliminado exitosamente.' })
  @ApiResponse({ status: 404, description: 'Empleado no encontrado.' })
  async remove(@Param('id', ParseIntPipe) id: number) {
    await this.empleadoService.remove(id);
    return { message: `Empleado con ID ${id} eliminado exitosamente.` };
  }
}
