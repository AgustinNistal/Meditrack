import { Repository } from 'typeorm';
import { Treatment } from '../entities/treatment.entity';
import { Medication } from '../entities/medication.entity';
import { User } from '../entities/user.entity';
export declare class TreatmentsService {
    private treatmentRepository;
    private medicationRepository;
    private userRepository;
    constructor(treatmentRepository: Repository<Treatment>, medicationRepository: Repository<Medication>, userRepository: Repository<User>);
    create(userId: number, medicationId: number, data: Partial<Treatment>): Promise<Treatment>;
    findAllByUser(userId: number): Promise<Treatment[]>;
    markAsTaken(treatmentId: number): Promise<Treatment>;
    generateSchedule(userId: number, medicationId: number): Promise<void>;
    deleteAllFutureTreatments(medicationId: number): Promise<void>;
}
