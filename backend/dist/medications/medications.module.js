"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.MedicationsModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const medication_entity_1 = require("../entities/medication.entity");
const treatment_entity_1 = require("../entities/treatment.entity");
const medications_service_1 = require("./medications.service");
const medications_controller_1 = require("./medications.controller");
const treatments_module_1 = require("../treatments/treatments.module");
let MedicationsModule = class MedicationsModule {
};
exports.MedicationsModule = MedicationsModule;
exports.MedicationsModule = MedicationsModule = __decorate([
    (0, common_1.Module)({
        imports: [
            typeorm_1.TypeOrmModule.forFeature([medication_entity_1.Medication, treatment_entity_1.Treatment]),
            treatments_module_1.TreatmentsModule,
        ],
        providers: [medications_service_1.MedicationsService],
        controllers: [medications_controller_1.MedicationsController],
        exports: [medications_service_1.MedicationsService],
    })
], MedicationsModule);
//# sourceMappingURL=medications.module.js.map