import { Entity, PrimaryGeneratedColumn, Column, OneToMany, ManyToOne } from 'typeorm';
import { Treatment } from './treatment.entity';
import { User } from './user.entity';

@Entity('medicamentos')
export class Medication {
  @PrimaryGeneratedColumn()
  id_medicamento: number;

  @Column()
  nombre_comercial: string;

  @Column()
  principio_activo: string;

  @Column({ nullable: true })
  forma_farmaceutica: string;

  @Column({ nullable: true })
  tipo_administracion: string;

  @Column()
  dosis: string;

  @Column()
  frecuencia: string;

  @Column('simple-array')
  horario: string[];

  @Column({ type: 'date' })
  fecha_inicio: Date;

  @Column({ type: 'date', nullable: true })
  fecha_fin: Date;

  @Column({ type: 'text', nullable: true })
  indicaciones: string;

  @Column()
  stock: number;

  @Column()
  color: string;

  @Column({ nullable: true, default: 'capsule' })
  pillShape: string;

  @Column('simple-array', { nullable: true })
  dias_semana: string[];

  @ManyToOne(() => User, (user) => user.medications)
  user: User;

  @OneToMany(() => Treatment, (treatment) => treatment.medication, { cascade: true, onDelete: 'CASCADE' })
  treatments: Treatment[];
}
