import { Treatment } from './treatment.entity';
import { User } from './user.entity';
export declare class Medication {
    id_medicamento: number;
    nombre_comercial: string;
    principio_activo: string;
    forma_farmaceutica: string;
    tipo_administracion: string;
    dosis: string;
    frecuencia: string;
    horario: string[];
    fecha_inicio: Date;
    fecha_fin: Date;
    indicaciones: string;
    stock: number;
    color: string;
    pillShape: string;
    dias_semana: string[];
    user: User;
    treatments: Treatment[];
}
