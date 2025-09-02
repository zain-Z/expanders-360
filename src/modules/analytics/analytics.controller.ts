import { Controller, Get, Query } from '@nestjs/common';
import { AnalyticsService } from './analytics.service';

@Controller('analytics')
export class AnalyticsController {
  constructor(private readonly svc: AnalyticsService) {}

  @Get('top-vendors')
  top(@Query('country') country: string) {
    return this.svc.topVendors(country);
  }
}
