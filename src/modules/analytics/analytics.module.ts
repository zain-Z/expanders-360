import { Module } from '@nestjs/common';
import { AnalyticsService } from './analytics.service';
import { AnalyticsController } from './analytics.controller';
import { MatchesModule } from '../matches/matches.module';
import { DocumentsModule } from '../documents/documents.module';

@Module({
  imports: [MatchesModule, DocumentsModule],
  providers: [AnalyticsService],
  controllers: [AnalyticsController],
  exports: [AnalyticsService],
})
export class AnalyticsModule {}
