import { User } from './user.entity';
import { Medication } from './medication.entity';
export declare enum TreatmentStatus {
    TOMADO = "tomado",
    OLVIDADO = "olvidado",
    RETRASADO = "retrasado"
}
export declare class Treatment {
    id_treatment: number;
    estado: TreatmentStatus;
    notificacion_enviada: boolean;
    fecha_registro: Date;
    user: User;
    medication: Medication;
}
