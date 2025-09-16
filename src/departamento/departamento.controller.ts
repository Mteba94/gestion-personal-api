import { Controller, Get, Post, Body, Patch, Param, Delete, ParseIntPipe } from '@nestjs/common';
import { DepartamentoService } from './departamento.service';
import { CreateDepartamentoDto } from './dto/create-departamento.dto';
import { UpdateDepartamentoDto } from './dto/update-departamento.dto';
import { ApiOperation, ApiParam, ApiResponse } from '@nestjs/swagger';
import { Departamento } from './entities/departamento.entity';

@Controller('departamento')
export class DepartamentoController {
  constructor(private readonly departamentoService: DepartamentoService) {}

  @Post()
  @ApiOperation({ summary: 'Crear un nuevo departamento' })
  @ApiResponse({ status: 201, description: 'Departamento creado exitosamente.', type: Departamento })
  @ApiResponse({ status: 409, description: 'Ya existe un departamento con este nombre.' })
  create(@Body() createDepartamentoDto: CreateDepartamentoDto): Promise<Departamento> {
    return this.departamentoService.create(createDepartamentoDto);
  }

  @Get()
  @ApiOperation({ summary: 'Obtener todos los departamentos' })
  @ApiResponse({ status: 200, description: 'Lista de departamentos obtenida exitosamente.', type: [Departamento] })
  findAll(): Promise<Departamento[]> {
    return this.departamentoService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener un departamento por ID' })
  @ApiParam({ name: 'id', description: 'ID del departamento' })
  @ApiResponse({ status: 200, description: 'Departamento encontrado.', type: Departamento })
  @ApiResponse({ status: 404, description: 'Departamento no encontrado.' })
  findOne(@Param('id', ParseIntPipe) id: number): Promise<Departamento> {
    return this.departamentoService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Actualizar un departamento' })
  @ApiParam({ name: 'id', description: 'ID del departamento' })
  @ApiResponse({ status: 200, description: 'Departamento actualizado exitosamente.', type: Departamento })
  @ApiResponse({ status: 404, description: 'Departamento no encontrado.' })
  @ApiResponse({ status: 409, description: 'Ya existe un departamento con el nombre proporcionado.' })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateDepartamentoDto: UpdateDepartamentoDto,
  ): Promise<Departamento> {
    return this.departamentoService.update(id, updateDepartamentoDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Eliminar un departamento' })
  @ApiParam({ name: 'id', description: 'ID del departamento' })
  @ApiResponse({ status: 200, description: 'Departamento eliminado exitosamente.' })
  @ApiResponse({ status: 404, description: 'Departamento no encontrado.' })
  async remove(@Param('id', ParseIntPipe) id: number) {
    await this.departamentoService.remove(id);
    return { message: `Departamento con ID ${id} eliminado exitosamente.` };
  }
}
