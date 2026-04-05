import { Treatment } from './treatment.entity';
import { Medication } from './medication.entity';
export declare class User {
    id_usuario: number;
    nombre: string;
    edad: number;
    sexo: string;
    telefono: string;
    email: string;
    password: string;
    preferencias_notificacion: any;
    historial_medico: string;
    contacto_emergencia: string;
    medications: Medication[];
    treatments: Treatment[];
    hashPassword(): Promise<void>;
}
