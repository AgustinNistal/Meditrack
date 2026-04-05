import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Medication } from '../entities/medication.entity';
import { Treatment } from '../entities/treatment.entity';

@Injectable()
export class MedicationsService {
  constructor(
    @InjectRepository(Medication)
    private medicationRepository: Repository<Medication>,
    @InjectRepository(Treatment)
    private treatmentRepository: Repository<Treatment>,
  ) { }

  findAll(): Promise<Medication[]> {
    return this.medicationRepository.find({ relations: ['user'] });
  }

  findAllByUser(userId: number): Promise<Medication[]> {
    return this.medicationRepository.find({
      where: { user: { id_usuario: userId } },
    });
  }

  findOne(id: number): Promise<Medication | null> {
    return this.medicationRepository.findOne({
      where: { id_medicamento: id },
      relations: ['user']
    });
  }

  async create(medicationData: any): Promise<Medication> {
    const { userId, ...data } = medicationData;
    const newMedication = this.medicationRepository.create(data as Partial<Medication>);

    // Ensure the relationship is saved correctly by converting to Number
    if (userId) {
      newMedication.user = { id_usuario: Number(userId) } as any;
    }

    return await this.medicationRepository.save(newMedication);
  }

  async update(id: number, medication: Partial<Medication>): Promise<Medication | null> {
    const { userId, ...updateData } = medication as any;
    await this.medicationRepository.update(id, updateData);
    return this.findOne(id);
  }

  async remove(id: number): Promise<void> {
    // Delete all treatments first to avoid FK constraint error
    await this.treatmentRepository.delete({ medication: { id_medicamento: id } });
    await this.medicationRepository.delete(id);
  }
}
