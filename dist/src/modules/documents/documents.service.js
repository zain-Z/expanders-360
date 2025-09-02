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
exports.DocumentsService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const projects_service_1 = require("../projects/projects.service");
let DocumentsService = class DocumentsService {
    constructor(docModel, projects) {
        this.docModel = docModel;
        this.projects = projects;
    }
    async create(dto) {
        const d = new this.docModel(dto);
        return d.save();
    }
    async search(q) {
        const query = {};
        if (q.tag)
            query.tags = q.tag;
        if (q.projectId)
            query.projectId = q.projectId;
        if (q.text)
            query.$text = { $search: q.text };
        return this.docModel.find(query).lean();
    }
    async countByCountry(country) {
        const projects = await this.projects.findByCountry(country);
        const ids = projects.map(p => p.id);
        if (ids.length === 0)
            return 0;
        return this.docModel.countDocuments({ projectId: { $in: ids } }).exec();
    }
};
exports.DocumentsService = DocumentsService;
exports.DocumentsService = DocumentsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)('ResearchDocument')),
    __metadata("design:paramtypes", [mongoose_2.Model,
        projects_service_1.ProjectsService])
], DocumentsService);
//# sourceMappingURL=documents.service.js.map