import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Match } from './entities/match.entity';
import { ProjectsService } from '../projects/projects.service';
import { VendorsService } from '../vendors/vendors.service';
import { NotificationsService } from '../notifications/notifications.service';

@Injectable()
export class MatchesService {
  constructor(
    @InjectRepository(Match) private readonly repo: Repository<Match>,
    private readonly projects: ProjectsService,
    private readonly vendors: VendorsService,
    private readonly notifications: NotificationsService,
  ) {}

  // rebuild matches for a project (id = string)
  async rebuildForProject(projectId: string): Promise<Match[]> {
    const project = await this.projects.findOne(projectId);
    if (!project) throw new NotFoundException('project not found');

    const vendors = await this.vendors.findByCountryAndService(project.country, project.services_needed || []);
    const result: Match[] = [];

    for (const v of vendors) {
      const servicesOverlap = (v.services_offered || []).filter(s => (project.services_needed || []).includes(s)).length;
      const slaWeight = Math.max(0, (24 - (v.response_sla_hours || 24)) / 6);
      const score = servicesOverlap * 2 + Number(v.rating || 0) + slaWeight;

      let existing = await this.repo.findOne({ where: { project_id: projectId, vendor_id: v.id } });
      if (!existing) {
        existing = this.repo.create({ project_id: projectId, vendor_id: v.id, score });
      } else {
        existing.score = score;
      }
      const saved = await this.repo.save(existing);

      // notify (non-blocking)
      this.notifications.notifyMatchCreated(projectId, v.id, score).catch(() => {});

      result.push(saved);
    }

    return result;
  }

  // top vendors per country (avg score last 30 days)
  async topVendorsByCountryLast30Days(country: string) {
    const thirty = new Date(); thirty.setDate(thirty.getDate() - 30);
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
}
