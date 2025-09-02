import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { ResearchDocument } from './documents.schema';
import { ProjectsService } from '../projects/projects.service';

@Injectable()
export class DocumentsService {
  constructor(@InjectModel('ResearchDocument') private readonly docModel: Model<ResearchDocument>,
    private readonly projects: ProjectsService) {}

  async create(dto: any) {
    const d = new this.docModel(dto);
    return d.save();
  }

  async search(q: any) {
    const query: any = {};
    if (q.tag) query.tags = q.tag;
    if (q.projectId) query.projectId = q.projectId;
    if (q.text) query.$text = { $search: q.text };
    return this.docModel.find(query).lean();
  }

  async countByCountry(country: string) {
    const projects = await this.projects.findByCountry(country);
    const ids = projects.map(p => p.id);
    if (ids.length === 0) return 0;
    return this.docModel.countDocuments({ projectId: { $in: ids } }).exec();
  }
}
