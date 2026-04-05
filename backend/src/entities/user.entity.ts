import { Entity, PrimaryGeneratedColumn, Column, OneToMany, BeforeInsert, BeforeUpdate } from 'typeorm';
import { Treatment } from './treatment.entity';
import { Medication } from './medication.entity';
import * as bcrypt from 'bcrypt';

@Entity('usuarios')
export class User {
  @PrimaryGeneratedColumn()
  id_usuario: number;

  @Column()
  nombre: string;

  @Column({ nullable: true })
  edad: number;

  @Column({ nullable: true })
  sexo: string;

  @Column({ nullable: true })
  telefono: string;

  @Column({ unique: true })
  email: string;

  @Column()
  password: string;

  @Column({ type: 'json', nullable: true })
  preferencias_notificacion: any;

  @Column({ type: 'text', nullable: true })
  historial_medico: string;

  @Column({ type: 'text', nullable: true })
  contacto_emergencia: string;

  @OneToMany(() => Medication, (medication) => medication.user)
  medications: Medication[];

  @OneToMany(() => Treatment, (treatment) => treatment.user)
  treatments: Treatment[];

  @BeforeInsert()
  @BeforeUpdate()
  async hashPassword() {
    if (this.password && !this.password.startsWith('$2b$')) {
      this.password = await bcrypt.hash(this.password, 10);
    }
  }
}
