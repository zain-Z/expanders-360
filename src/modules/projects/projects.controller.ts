import { Controller, Get, Param, Post, Body } from '@nestjs/common';
import { ProjectsService } from './projects.service';

@Controller('projects')
export class ProjectsController {
  constructor(private svc: ProjectsService) {}

  @Get(':id')
  get(@Param('id') id: string) {
    return this.svc.findOne(id);
  }
}
