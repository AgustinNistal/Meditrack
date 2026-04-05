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
exports.MedicationsService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const medication_entity_1 = require("../entities/medication.entity");
const treatment_entity_1 = require("../entities/treatment.entity");
let MedicationsService = class MedicationsService {
    medicationRepository;
    treatmentRepository;
    constructor(medicationRepository, treatmentRepository) {
        this.medicationRepository = medicationRepository;
        this.treatmentRepository = treatmentRepository;
    }
    findAll() {
        return this.medicationRepository.find({ relations: ['user'] });
    }
    findAllByUser(userId) {
        return this.medicationRepository.find({
            where: { user: { id_usuario: userId } },
        });
    }
    findOne(id) {
        return this.medicationRepository.findOne({
            where: { id_medicamento: id },
            relations: ['user']
        });
    }
    async create(medicationData) {
        const { userId, ...data } = medicationData;
        const newMedication = this.medicationRepository.create(data);
        if (userId) {
            newMedication.user = { id_usuario: Number(userId) };
        }
        return await this.medicationRepository.save(newMedication);
    }
    async update(id, medication) {
        const { userId, ...updateData } = medication;
        await this.medicationRepository.update(id, updateData);
        return this.findOne(id);
    }
    async remove(id) {
        await this.treatmentRepository.delete({ medication: { id_medicamento: id } });
        await this.medicationRepository.delete(id);
    }
};
exports.MedicationsService = MedicationsService;
exports.MedicationsService = MedicationsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(medication_entity_1.Medication)),
    __param(1, (0, typeorm_1.InjectRepository)(treatment_entity_1.Treatment)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository])
], MedicationsService);
//# sourceMappingURL=medications.service.js.map