import { TreatmentsService } from './treatments.service';
import { Treatment } from '../entities/treatment.entity';
export declare class TreatmentsController {
    private readonly treatmentsService;
    constructor(treatmentsService: TreatmentsService);
    create(userId: string, medicationId: string, data: Partial<Treatment>): Promise<Treatment>;
    findAllByUser(userId: string): Promise<Treatment[]>;
    markAsTaken(id: string): Promise<Treatment>;
}
