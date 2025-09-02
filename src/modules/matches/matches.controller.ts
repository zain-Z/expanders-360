import { Controller, Post, Param } from '@nestjs/common';
import { MatchesService } from './matches.service';

@Controller('projects')
export class MatchesController {
  constructor(private readonly svc: MatchesService) {}

  @Post(':id/matches/rebuild')
  async rebuild(@Param('id') id: string) {
    return this.svc.rebuildForProject(id);
  }
}
