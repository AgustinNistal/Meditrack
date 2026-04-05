"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
const typeorm_1 = require("typeorm");
const medication_entity_1 = require("../entities/medication.entity");
const user_entity_1 = require("../entities/user.entity");
const treatment_entity_1 = require("../entities/treatment.entity");
const fs = __importStar(require("fs"));
const path = __importStar(require("path"));
const dotenv = __importStar(require("dotenv"));
dotenv.config({ path: path.join(__dirname, '../../.env') });
const AppDataSource = new typeorm_1.DataSource({
    type: 'postgres',
    host: process.env.DB_HOST || 'localhost',
    port: parseInt(process.env.DB_PORT || '5432'),
    username: process.env.DB_USERNAME || 'postgres',
    password: process.env.DB_PASSWORD || 'secret',
    database: process.env.DB_DATABASE || 'meditrack',
    entities: [medication_entity_1.Medication, user_entity_1.User, treatment_entity_1.Treatment],
    synchronize: true,
});
async function seed() {
    console.log('Starting seeding process...');
    try {
        await AppDataSource.initialize();
        console.log('Data Source has been initialized!');
        const medicationRepository = AppDataSource.getRepository(medication_entity_1.Medication);
        const userRepository = AppDataSource.getRepository(user_entity_1.User);
        const treatmentRepository = AppDataSource.getRepository(treatment_entity_1.Treatment);
        let user = await userRepository.findOne({ where: { email: 'test@example.com' } });
        if (!user) {
            user = userRepository.create({
                nombre: 'Usuario de Prueba',
                email: 'test@example.com',
            });
            user = await userRepository.save(user);
            console.log('Default user created');
        }
        const jsonPath = path.join(__dirname, '../../medicamentos.json');
        if (!fs.existsSync(jsonPath)) {
            throw new Error(`Dataset not found at ${jsonPath}`);
        }
        const rawData = fs.readFileSync(jsonPath, 'utf8');
        const data = JSON.parse(rawData);
        for (const categoria of data.categorias) {
            for (const medData of categoria.medicamentos) {
                const medication = medicationRepository.create({
                    nombre_comercial: medData.nombre_comercial,
                    principio_activo: medData.principio_activo,
                    color: medData.color,
                    tipo_administracion: medData.tipo_administracion,
                    forma_farmaceutica: medData.forma_farmaceutica,
                    horario: ['08:00', '20:00'],
                    fecha_inicio: new Date(),
                    stock: 30,
                    frecuencia: 'Diaria',
                    dosis: '1 comprimido',
                });
                const savedMed = await medicationRepository.save(medication);
                console.log(`Seeded Medication: ${savedMed.nombre_comercial}`);
                const today = new Date();
                for (let i = 0; i < 7; i++) {
                    const currentDate = new Date(today);
                    currentDate.setDate(today.getDate() + i);
                    for (const time of savedMed.horario) {
                        const [hours, minutes] = time.split(':').map(Number);
                        const treatmentDate = new Date(currentDate);
                        treatmentDate.setHours(hours, minutes, 0, 0);
                        const treatment = treatmentRepository.create({
                            estado: treatment_entity_1.TreatmentStatus.OLVIDADO,
                            fecha_registro: treatmentDate,
                            user,
                            medication: savedMed,
                        });
                        await treatmentRepository.save(treatment);
                    }
                }
                console.log(`Generated 7 days of treatments for ${savedMed.nombre_comercial}`);
            }
        }
        await AppDataSource.destroy();
        console.log('Seeding complete!');
    }
    catch (error) {
        console.error('Error during Data Source initialization or seeding:', error);
        process.exit(1);
    }
}
seed();
//# sourceMappingURL=seed.js.map