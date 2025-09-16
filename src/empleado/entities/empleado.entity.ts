import { Departamento } from "src/departamento/entities/departamento.entity";
import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm";

@Entity('Empleado')
export class Empleado {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({ type: 'varchar', length: 255 })
    nombre: string;

    @Column({ type: 'varchar', length: 255 })
    apellido: string;

    @Column({ type: 'varchar', length: 255, unique: true, nullable: true })
    email: string;

    @Column({ type: 'varchar', length: 20, nullable: true })
    telefono: string;

    @Column({ type: 'decimal', precision: 10, scale: 2 })
    salario: number;

    @Column({ type: 'date' })
    fechaContratacion: Date;

    @Column({ type: 'varchar', length: 255, nullable: true })
    cargo: string;

    @Column({ type: 'boolean', default: true })
    activo: boolean;

    @Column()
    departamentoId: number;

    @ManyToOne(() => Departamento, (departamento) => departamento.empleados)
    @JoinColumn({ name: 'departamentoId' })
    departamento: Departamento;
}
