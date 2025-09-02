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
exports.MatchesService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const match_entity_1 = require("./entities/match.entity");
const projects_service_1 = require("../projects/projects.service");
const vendors_service_1 = require("../vendors/vendors.service");
const notifications_service_1 = require("../notifications/notifications.service");
let MatchesService = class MatchesService {
    constructor(repo, projects, vendors, notifications) {
        this.repo = repo;
        this.projects = projects;
        this.vendors = vendors;
        this.notifications = notifications;
    }
    async rebuildForProject(projectId) {
        const project = await this.projects.findOne(projectId);
        if (!project)
            throw new common_1.NotFoundException('project not found');
        const vendors = await this.vendors.findByCountryAndService(project.country, project.services_needed || []);
        const result = [];
        for (const v of vendors) {
            const servicesOverlap = (v.services_offered || []).filter(s => (project.services_needed || []).includes(s)).length;
            const slaWeight = Math.max(0, (24 - (v.response_sla_hours || 24)) / 6);
            const score = servicesOverlap * 2 + Number(v.rating || 0) + slaWeight;
            let existing = await this.repo.findOne({ where: { project_id: projectId, vendor_id: v.id } });
            if (!existing) {
                existing = this.repo.create({ project_id: projectId, vendor_id: v.id, score });
            }
            else {
                existing.score = score;
            }
            const saved = await this.repo.save(existing);
            this.notifications.notifyMatchCreated(projectId, v.id, score).catch(() => { });
            result.push(saved);
        }
        return result;
    }
    async topVendorsByCountryLast30Days(country) {
        const thirty = new Date();
        thirty.setDate(thirty.getDate() - 30);
        const qb = this.repo.createQueryBuilder('m')
            .innerJoin('projects', 'p', 'p.id = m.project_id')
            .where('p.country = :country', { country })
            .andWhere('m.created_at > :d', { d: thirty.toISOString() })
            .select('m.vendor_id', 'vendor_id')
            .addSelect('AVG(m.score)', 'avg_score')
            .groupBy('m.vendor_id')
            .orderBy('avg_score', 'DESC')
            .limit(3);
        return qb.getRawMany();
    }
};
exports.MatchesService = MatchesService;
exports.MatchesService = MatchesService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(match_entity_1.Match)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        projects_service_1.ProjectsService,
        vendors_service_1.VendorsService,
        notifications_service_1.NotificationsService])
], MatchesService);
//# sourceMappingURL=matches.service.js.map