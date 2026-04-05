import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Treatment, TreatmentStatus } from '../entities/treatment.entity';
import { Medication } from '../entities/medication.entity';
import { User } from '../entities/user.entity';

@Injectable()
export class TreatmentsService {
  constructor(
    @InjectRepository(Treatment)
    private treatmentRepository: Repository<Treatment>,
    @InjectRepository(Medication)
    private medicationRepository: Repository<Medication>,
    @InjectRepository(User)
    private userRepository: Repository<User>,
  ) {}

  async create(userId: number, medicationId: number, data: Partial<Treatment>): Promise<Treatment> {
    const user = await this.userRepository.findOne({ where: { id_usuario: userId } });
    const medication = await this.medicationRepository.findOne({ where: { id_medicamento: medicationId } });

    if (!user || !medication) {
      throw new NotFoundException('User or Medication not found');
    }

    const treatment = this.treatmentRepository.create({
      ...data,
      user,
      medication,
    });

    return this.treatmentRepository.save(treatment);
  }

  async findAllByUser(userId: number): Promise<Treatment[]> {
    return this.treatmentRepository.find({
      where: { user: { id_usuario: userId } },
      relations: ['medication'],
    });
  }

  async markAsTaken(treatmentId: number): Promise<Treatment> {
    const treatment = await this.treatmentRepository.findOne({
      where: { id_treatment: treatmentId },
      relations: ['medication'],
    });

    if (!treatment) {
      throw new NotFoundException('Treatment not found');
    }

    if (treatment.estado !== TreatmentStatus.TOMADO) {
      treatment.estado = TreatmentStatus.TOMADO;
      
      // Stock management
      if (treatment.medication.stock > 0) {
        treatment.medication.stock -= 1;
        await this.medicationRepository.save(treatment.medication);
      }
      
      return this.treatmentRepository.save(treatment);
    }

    return treatment;
  }

  async generateSchedule(userId: number, medicationId: number): Promise<void> {
    const user = await this.userRepository.findOne({ where: { id_usuario: userId } });
    const medication = await this.medicationRepository.findOne({ where: { id_medicamento: medicationId } });

    if (!user || !medication) {
      console.error(`ERROR: User (${userId}) or Medication (${medicationId}) not found for schedule generation`);
      throw new NotFoundException('User or Medication not found');
    }

    console.log(`Generating schedule for User: ${userId}, Medication: ${medication.nombre_comercial}, Schedules: ${medication.horario.join(', ')}`);

    const today = new Date();
    today.setHours(0, 0, 0, 0); // Normalize to start of today local time
    const treatments: Treatment[] = [];

    for (let i = 0; i < 7; i++) {
      const currentDate = new Date(today);
      currentDate.setDate(today.getDate() + i);

      const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
      const currentDayName = dayNames[currentDate.getDay()];

      // Filter by specified days if dias_semana is not empty
      if (medication.dias_semana && medication.dias_semana.length > 0) {
        if (!medication.dias_semana.includes(currentDayName)) {
          continue; // Skip days not matching the frequency
        }
      }

      for (const time of medication.horario) {
        const [hours, minutes] = time.split(':').map(Number);
        const treatmentDate = new Date(currentDate);
        treatmentDate.setHours(hours, minutes, 0, 0);

        const treatment = this.treatmentRepository.create({
          estado: TreatmentStatus.OLVIDADO,
          fecha_registro: treatmentDate,
          user,
          medication,
        });
        treatments.push(treatment);
      }
    }

    await this.treatmentRepository.save(treatments);
    console.log(`SUCCESS: Created ${treatments.length} treatment records for ${medication.nombre_comercial} (User ID: ${userId})`);
  }

  async deleteAllFutureTreatments(medicationId: number): Promise<void> {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    // Delete all treatments for this medication that are not yet marked as 'taken'
    // To ensure a full refresh, we delete historical untaken ones too if we want a clean grid.
    await this.treatmentRepository.delete({
      medication: { id_medicamento: medicationId },
      estado: TreatmentStatus.OLVIDADO, // Only delete if not taken
    });
    console.log(`Medication ${medicationId}: Deleted untaken treatments to prepare for regeneration.`);
  }
}
