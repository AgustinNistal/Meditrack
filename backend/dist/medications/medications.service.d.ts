import { Repository } from 'typeorm';
import { Medication } from '../entities/medication.entity';
import { Treatment } from '../entities/treatment.entity';
export declare class MedicationsService {
    private medicationRepository;
    private treatmentRepository;
    constructor(medicationRepository: Repository<Medication>, treatmentRepository: Repository<Treatment>);
    findAll(): Promise<Medication[]>;
    findAllByUser(userId: number): Promise<Medication[]>;
    findOne(id: number): Promise<Medication | null>;
    create(medicationData: any): Promise<Medication>;
    update(id: number, medication: Partial<Medication>): Promise<Medication | null>;
    remove(id: number): Promise<void>;
}
