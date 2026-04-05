import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { MedicationsService } from './medications.service';
import { Medication } from '../entities/medication.entity';
import { TreatmentsService } from '../treatments/treatments.service';

@Controller('medications')
export class MedicationsController {
  constructor(
    private readonly medicationsService: MedicationsService,
    private readonly treatmentsService: TreatmentsService,
  ) {}

  @Get()
  findAll() {
    require('fs').appendFileSync('frontend_payloads.log', 'GET /medications hit\n');
    return this.medicationsService.findAll();
  }

  @Get('user/:userId')
  findByUser(@Param('userId') userId: string) {
    return this.medicationsService.findAllByUser(+userId);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.medicationsService.findOne(+id);
  }

  @Post()
  async create(@Body() medicationWithUser: Partial<Medication> & { userId: number }) {
    if (!medicationWithUser.userId) {
      throw new Error('UserId is required to relate medication and generate schedule');
    }
    
    console.log('--- CREATE MEDICATION PAYLOAD ---', medicationWithUser);
    const newMed = await this.medicationsService.create(medicationWithUser);
    
    // Automatically generate 7 days of schedule for the new medication using the provided userId
    await this.treatmentsService.generateSchedule(Number(medicationWithUser.userId), newMed.id_medicamento);
    return newMed;
  }

  @Patch(':id')
  async update(@Param('id') id: string, @Body() medication: Partial<Medication> & { userId?: number }) {
    const updated = await this.medicationsService.update(+id, medication);
    
    // If we have a userId, regenerate the schedule to align the grid with the new medication details
    if (medication.userId) {
      await this.treatmentsService.deleteAllFutureTreatments(+id);
      await this.treatmentsService.generateSchedule(Number(medication.userId), +id);
    }
    
    return updated;
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.medicationsService.remove(+id);
  }
}
