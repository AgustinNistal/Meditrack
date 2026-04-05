import { MedicationsService } from './medications.service';
import { Medication } from '../entities/medication.entity';
import { TreatmentsService } from '../treatments/treatments.service';
export declare class MedicationsController {
    private readonly medicationsService;
    private readonly treatmentsService;
    constructor(medicationsService: MedicationsService, treatmentsService: TreatmentsService);
    findAll(): Promise<Medication[]>;
    findByUser(userId: string): Promise<Medication[]>;
    findOne(id: string): Promise<Medication | null>;
    create(medicationWithUser: Partial<Medication> & {
        userId: number;
    }): Promise<Medication>;
    update(id: string, medication: Partial<Medication> & {
        userId?: number;
    }): Promise<Medication | null>;
    remove(id: string): Promise<void>;
}
