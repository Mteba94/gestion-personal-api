import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty, IsNumber, IsOptional, IsString, MaxLength } from "class-validator";

export class CreateDepartamentoDto {
    @ApiProperty({
        description: 'Nombre del departamento',
        example: 'Recursos Humanos',
    })
    @IsString()
    @IsNotEmpty()
    @MaxLength(255)
    nombre: string;

    @ApiProperty({
        description: 'Descripción detallada del departamento',
        example: 'Se encarga de la gestión del personal.',
        required: false,
    })
    @IsString()
    @IsOptional()
    descripcion?: string;

    @ApiProperty({
        description: 'Presupuesto anual del departamento',
        example: 150000.00,
        required: false,
    })
    @IsNumber()
    @IsOptional()
    presupuesto?: number;

    @ApiProperty({
        description: 'Ubicación física del departamento',
        example: 'Edificio A, piso 3',
        required: false,
    })
    @IsString()
    @IsOptional()
    ubicacion?: string;
    
    @ApiProperty({
        description: 'Fecha de creación del departamento (YYYY-MM-DD)',
        example: '2025-09-15',
    })
    @IsNotEmpty()
    fechaCreacion: Date;
}
