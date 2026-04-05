import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Medication } from '../entities/medication.entity';
import { Treatment } from '../entities/treatment.entity';
import { MedicationsService } from './medications.service';
import { MedicationsController } from './medications.controller';
import { TreatmentsModule } from '../treatments/treatments.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([Medication, Treatment]),
    TreatmentsModule,
  ],
  providers: [MedicationsService],
  controllers: [MedicationsController],
  exports: [MedicationsService],
})
export class MedicationsModule {}
