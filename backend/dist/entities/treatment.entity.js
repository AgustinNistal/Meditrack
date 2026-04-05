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
Object.defineProperty(exports, "__esModule", { value: true });
exports.Treatment = exports.TreatmentStatus = void 0;
const typeorm_1 = require("typeorm");
const user_entity_1 = require("./user.entity");
const medication_entity_1 = require("./medication.entity");
var TreatmentStatus;
(function (TreatmentStatus) {
    TreatmentStatus["TOMADO"] = "tomado";
    TreatmentStatus["OLVIDADO"] = "olvidado";
    TreatmentStatus["RETRASADO"] = "retrasado";
})(TreatmentStatus || (exports.TreatmentStatus = TreatmentStatus = {}));
let Treatment = class Treatment {
    id_treatment;
    estado;
    notificacion_enviada;
    fecha_registro;
    user;
    medication;
};
exports.Treatment = Treatment;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)(),
    __metadata("design:type", Number)
], Treatment.prototype, "id_treatment", void 0);
__decorate([
    (0, typeorm_1.Column)({
        type: 'enum',
        enum: TreatmentStatus,
        default: TreatmentStatus.OLVIDADO,
    }),
    __metadata("design:type", String)
], Treatment.prototype, "estado", void 0);
__decorate([
    (0, typeorm_1.Column)({ default: false }),
    __metadata("design:type", Boolean)
], Treatment.prototype, "notificacion_enviada", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'timestamp' }),
    __metadata("design:type", Date)
], Treatment.prototype, "fecha_registro", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => user_entity_1.User, (user) => user.treatments),
    __metadata("design:type", user_entity_1.User)
], Treatment.prototype, "user", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => medication_entity_1.Medication, (medication) => medication.treatments),
    __metadata("design:type", medication_entity_1.Medication)
], Treatment.prototype, "medication", void 0);
exports.Treatment = Treatment = __decorate([
    (0, typeorm_1.Entity)('tratamientos')
], Treatment);
//# sourceMappingURL=treatment.entity.js.map