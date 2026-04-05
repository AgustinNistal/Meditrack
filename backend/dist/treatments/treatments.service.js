"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TreatmentsService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const treatment_entity_1 = require("../entities/treatment.entity");
const medication_entity_1 = require("../entities/medication.entity");
const user_entity_1 = require("../entities/user.entity");
let TreatmentsService = class TreatmentsService {
    treatmentRepository;
    medicationRepository;
    userRepository;
    constructor(treatmentRepository, medicationRepository, userRepository) {
        this.treatmentRepository = treatmentRepository;
        this.medicationRepository = medicationRepository;
        this.userRepository = userRepository;
    }
    async create(userId, medicationId, data) {
        const user = await this.userRepository.findOne({ where: { id_usuario: userId } });
        const medication = await this.medicationRepository.findOne({ where: { id_medicamento: medicationId } });
        if (!user || !medication) {
            throw new common_1.NotFoundException('User or Medication not found');
        }
        const treatment = this.treatmentRepository.create({
            ...data,
            user,
            medication,
        });
        return this.treatmentRepository.save(treatment);
    }
    async findAllByUser(userId) {
        return this.treatmentRepository.find({
            where: { user: { id_usuario: userId } },
            relations: ['medication'],
        });
    }
    async markAsTaken(treatmentId) {
        const treatment = await this.treatmentRepository.findOne({
            where: { id_treatment: treatmentId },
            relations: ['medication'],
        });
        if (!treatment) {
            throw new common_1.NotFoundException('Treatment not found');
        }
        if (treatment.estado !== treatment_entity_1.TreatmentStatus.TOMADO) {
            treatment.estado = treatment_entity_1.TreatmentStatus.TOMADO;
            if (treatment.medication.stock > 0) {
                treatment.medication.stock -= 1;
                await this.medicationRepository.save(treatment.medication);
            }
            return this.treatmentRepository.save(treatment);
        }
        return treatment;
    }
    async generateSchedule(userId, medicationId) {
        const user = await this.userRepository.findOne({ where: { id_usuario: userId } });
        const medication = await this.medicationRepository.findOne({ where: { id_medicamento: medicationId } });
        if (!user || !medication) {
            console.error(`ERROR: User (${userId}) or Medication (${medicationId}) not found for schedule generation`);
            throw new common_1.NotFoundException('User or Medication not found');
        }
        console.log(`Generating schedule for User: ${userId}, Medication: ${medication.nombre_comercial}, Schedules: ${medication.horario.join(', ')}`);
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const treatments = [];
        for (let i = 0; i < 7; i++) {
            const currentDate = new Date(today);
            currentDate.setDate(today.getDate() + i);
            const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
            const currentDayName = dayNames[currentDate.getDay()];
            if (medication.dias_semana && medication.dias_semana.length > 0) {
                if (!medication.dias_semana.includes(currentDayName)) {
                    continue;
                }
            }
            for (const time of medication.horario) {
                const [hours, minutes] = time.split(':').map(Number);
                const treatmentDate = new Date(currentDate);
                treatmentDate.setHours(hours, minutes, 0, 0);
                const treatment = this.treatmentRepository.create({
                    estado: treatment_entity_1.TreatmentStatus.OLVIDADO,
                    fecha_registro: treatmentDate,
                    user,
                    medication,
                });
                treatments.push(treatment);
            }
        }
        await this.treatmentRepository.save(treatments);
        console.log(`SUCCESS: Created ${treatments.length} treatment records for ${medication.nombre_comercial} (User ID: ${userId})`);
    }
    async deleteAllFutureTreatments(medicationId) {
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        await this.treatmentRepository.delete({
            medication: { id_medicamento: medicationId },
            estado: treatment_entity_1.TreatmentStatus.OLVIDADO,
        });
        console.log(`Medication ${medicationId}: Deleted untaken treatments to prepare for regeneration.`);
    }
};
exports.TreatmentsService = TreatmentsService;
exports.TreatmentsService = TreatmentsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(treatment_entity_1.Treatment)),
    __param(1, (0, typeorm_1.InjectRepository)(medication_entity_1.Medication)),
    __param(2, (0, typeorm_1.InjectRepository)(user_entity_1.User)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository])
], TreatmentsService);
//# sourceMappingURL=treatments.service.js.map