import { Injectable } from '@nestjs/common';
import { MatchesService } from '../matches/matches.service';
import { DocumentsService } from '../documents/documents.service';

@Injectable()
export class AnalyticsService {
  constructor(private readonly matches: MatchesService, private readonly docs: DocumentsService) {}

  async topVendors(country: string) {
    const top = await this.matches.topVendorsByCountryLast30Days(country);
    const docCount = await this.docs.countByCountry(country);
    return { country, top, documents_count: docCount };
  }
}
