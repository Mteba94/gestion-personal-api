import { ApiProperty } from "@nestjs/swagger";
import { IsEmail, IsNotEmpty, IsNumber, IsOptional, IsString, MaxLength } from "class-validator";

export class CreateEmpleadoDto {
    @ApiProperty({
        description: 'Nombre del empleado',
        example: 'Juan',
    })
    @IsString()
    @IsNotEmpty()
    @MaxLength(255)
    nombre: string;

    @ApiProperty({
        description: 'Apellido del empleado',
        example: 'Pérez',
    })
    @IsString()
    @IsNotEmpty()
    @MaxLength(255)
    apellido: string;

    @ApiProperty({
        description: 'Correo electrónico del empleado (debe ser único)',
        example: 'juan.perez@empresa.com',
        required: false,
    })
    @IsEmail()
    @IsOptional()
    @MaxLength(255)
    email?: string;

    @ApiProperty({
        description: 'Teléfono del empleado',
        example: '1234-5678',
        required: false,
    })
    @IsString()
    @IsOptional()
    @MaxLength(20)
    telefono?: string;

    @ApiProperty({
        description: 'Salario mensual del empleado',
        example: 2500.50,
    })
    @IsNumber()
    @IsNotEmpty()
    salario: number;

    @ApiProperty({
        description: 'Fecha de contratación del empleado (YYYY-MM-DD)',
        example: '2025-09-15',
    })
    @IsNotEmpty()
    fechaContratacion: Date;

    @ApiProperty({
        description: 'Cargo o posición del empleado',
        example: 'Desarrollador Junior',
        required: false,
    })
    @IsString()
    @IsOptional()
    @MaxLength(255)
    cargo?: string;

    @ApiProperty({
        description: 'ID del departamento al que pertenece el empleado',
        example: 1,
    })
    @IsNumber()
    @IsNotEmpty()
    departamentoId: number;
}
