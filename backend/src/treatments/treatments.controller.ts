import { Controller, Get, Post, Body, Param, Patch } from '@nestjs/common';
import { TreatmentsService } from './treatments.service';
import { Treatment } from '../entities/treatment.entity';

@Controller('treatments')
export class TreatmentsController {
  constructor(private readonly treatmentsService: TreatmentsService) {}

  @Post(':userId/:medicationId')
  create(
    @Param('userId') userId: string,
    @Param('medicationId') medicationId: string,
    @Body() data: Partial<Treatment>,
  ) {
    return this.treatmentsService.create(+userId, +medicationId, data);
  }

  @Get('user/:userId')
  findAllByUser(@Param('userId') userId: string) {
    return this.treatmentsService.findAllByUser(+userId);
  }

  @Patch(':id/take')
  markAsTaken(@Param('id') id: string) {
    return this.treatmentsService.markAsTaken(+id);
  }
}
