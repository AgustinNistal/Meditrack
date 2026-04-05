import { DataSource } from 'typeorm';
import { Medication } from '../entities/medication.entity';
import { User } from '../entities/user.entity';
import { Treatment, TreatmentStatus } from '../entities/treatment.entity';
import * as fs from 'fs';
import * as path from 'path';
import * as dotenv from 'dotenv';

dotenv.config({ path: path.join(__dirname, '../../.env') });

const AppDataSource = new DataSource({
  type: 'postgres',
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT || '5432'),
  username: process.env.DB_USERNAME || 'postgres',
  password: process.env.DB_PASSWORD || 'secret',
  database: process.env.DB_DATABASE || 'meditrack',
  entities: [Medication, User, Treatment],
  synchronize: true,
});

async function seed() {
  console.log('Starting seeding process...');
  
  try {
    await AppDataSource.initialize();
    console.log('Data Source has been initialized!');

    const medicationRepository = AppDataSource.getRepository(Medication);
    const userRepository = AppDataSource.getRepository(User);
    const treatmentRepository = AppDataSource.getRepository(Treatment);

    // 1. Ensure a default user exists
    let user = await userRepository.findOne({ where: { email: 'test@example.com' } });
    if (!user) {
      user = userRepository.create({
        nombre: 'Usuario de Prueba',
        email: 'test@example.com',
      });
      user = await userRepository.save(user);
      console.log('Default user created');
    }

    // 2. Load medications from JSON
    const jsonPath = path.join(__dirname, '../../medicamentos.json');
    if (!fs.existsSync(jsonPath)) {
      throw new Error(`Dataset not found at ${jsonPath}`);
    }

    const rawData = fs.readFileSync(jsonPath, 'utf8');
    const data = JSON.parse(rawData);

    // Clear existing data (Optional, but useful for clean seed)
    // await treatmentRepository.delete({});
    // await medicationRepository.delete({});

    for (const categoria of data.categorias) {
      for (const medData of categoria.medicamentos) {
        const medication = medicationRepository.create({
          nombre_comercial: medData.nombre_comercial,
          principio_activo: medData.principio_activo,
          color: medData.color,
          tipo_administracion: medData.tipo_administracion,
          forma_farmaceutica: medData.forma_farmaceutica,
          horario: ['08:00', '20:00'], // Default schedules
          fecha_inicio: new Date(),
          stock: 30,
          frecuencia: 'Diaria',
          dosis: '1 comprimido',
        });
        
        const savedMed = await medicationRepository.save(medication);
        console.log(`Seeded Medication: ${savedMed.nombre_comercial}`);

        // 3. Generate treatments for the next 7 days
        const today = new Date();
        for (let i = 0; i < 7; i++) {
          const currentDate = new Date(today);
          currentDate.setDate(today.getDate() + i);

          for (const time of savedMed.horario) {
            const [hours, minutes] = time.split(':').map(Number);
            const treatmentDate = new Date(currentDate);
            treatmentDate.setHours(hours, minutes, 0, 0);

            const treatment = treatmentRepository.create({
              estado: TreatmentStatus.OLVIDADO,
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
  } catch (error) {
    console.error('Error during Data Source initialization or seeding:', error);
    process.exit(1);
  }
}

seed();
