import { Empleado } from "src/empleado/entities/empleado.entity";
import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm";

@Entity('Departamento')
export class Departamento {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({ type: 'varchar', length: 255 })
    nombre: string;

    @Column({ type: 'text', nullable: true })
    descripcion: string;

    @Column({ type: 'decimal', precision: 15, scale: 2, nullable: true })
    presupuesto: number;

    @Column({ type: 'varchar', length: 255, nullable: true })
    ubicacion: string;

    @Column({ type: 'date' })
    fechaCreacion: Date;

    @OneToMany(() => Empleado, (empleado) => empleado.departamento)
    empleados: Empleado[];
}
