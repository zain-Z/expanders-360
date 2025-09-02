import { Injectable, Logger } from '@nestjs/common';
import { Cron, CronExpression } from '@nestjs/schedule';
import { MatchesService } from '../matches/matches.service';

@Injectable()
export class SchedulerService {
  private logger = new Logger('Scheduler');
  constructor(private readonly matches: MatchesService) {}

  @Cron(CronExpression.EVERY_DAY_AT_MIDNIGHT)
  async refreshDaily() {
    this.logger.log('Daily refresh placeholder');
  }
}
