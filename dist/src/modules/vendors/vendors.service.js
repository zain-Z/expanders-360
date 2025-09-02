"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.VendorsService = void 0;
const common_1 = require("@nestjs/common");
let VendorsService = class VendorsService {
    constructor() {
        this.vendors = [
            {
                id: 'v1',
                name: 'Vendor A',
                countries_supported: ['EG'],
                services_offered: ['logistics', 'compliance'],
                rating: 4.5,
                response_sla_hours: 6
            },
            {
                id: 'v2',
                name: 'Vendor B',
                countries_supported: ['US'],
                services_offered: ['marketing'],
                rating: 4.0,
                response_sla_hours: 12
            },
            {
                id: 'v3',
                name: 'Vendor C',
                countries_supported: ['EG'],
                services_offered: ['legal', 'finance'],
                rating: 3.8,
                response_sla_hours: 24
            },
        ];
    }
    findAll() {
        return this.vendors;
    }
    findById(id) {
        return this.vendors.find(v => v.id === id);
    }
    findByCountryAndService(country, servicesNeeded) {
        return this.vendors.filter(v => (v.countries_supported || []).includes(country) &&
            (servicesNeeded || []).some(s => (v.services_offered || []).includes(s)));
    }
};
exports.VendorsService = VendorsService;
exports.VendorsService = VendorsService = __decorate([
    (0, common_1.Injectable)()
], VendorsService);
//# sourceMappingURL=vendors.service.js.map