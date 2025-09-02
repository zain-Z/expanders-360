import { Injectable } from '@nestjs/common';
import { Project } from './project.entity';

@Injectable()
export class ProjectsService {
  private projects: Project[] = [];

  findOne(id: string): Project | null {
    return this.projects.find(p => p.id === id) || null;
  }

  findByCountry(country: string): Project[] {
    return this.projects.filter(p => p.country === country);
  }
}
