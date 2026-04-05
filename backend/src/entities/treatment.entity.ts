import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, CreateDateColumn } from 'typeorm';
import { User } from './user.entity';
import { Medication } from './medication.entity';

export enum TreatmentStatus {
  TOMADO = 'tomado',
  OLVIDADO = 'olvidado',
  RETRASADO = 'retrasado',
}

@Entity('tratamientos')
export class Treatment {
  @PrimaryGeneratedColumn()
  id_treatment: number;

  @Column({
    type: 'enum',
    enum: TreatmentStatus,
    default: TreatmentStatus.OLVIDADO,
  })
  estado: TreatmentStatus;

  @Column({ default: false })
  notificacion_enviada: boolean;

  @Column({ type: 'timestamp' })
  fecha_registro: Date;

  @ManyToOne(() => User, (user) => user.treatments)
  user: User;

  @ManyToOne(() => Medication, (medication) => medication.treatments)
  medication: Medication;
}
