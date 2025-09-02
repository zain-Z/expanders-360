import { Injectable } from '@nestjs/common';
import { Vendor } from './vendor.entity';

@Injectable()
export class VendorsService {
  // sample in-memory vendors with string ids
  private vendors: Vendor[] = [
    {
      id: 'v1',
      name: 'Vendor A',
      countries_supported: ['EG'],
      services_offered: ['logistics','compliance'],
      rating: 4.5,
      response_sla_hours: 6
    },
    {
      id: 'v2',
      name: 'Vendor B',
      countries_supported: ['US'],
      services_offered: ['marketing'],
      rating: 4.0,
      response_sla_hours: 12
    },
    {
      id: 'v3',
      name: 'Vendor C',
      countries_supported: ['EG'],
      services_offered: ['legal','finance'],
      rating: 3.8,
      response_sla_hours: 24
    },
  ];

  findAll(): Vendor[] {
    return this.vendors;
  }

  findById(id: string): Vendor | undefined {
    return this.vendors.find(v => v.id === id);
  }

  findByCountryAndService(country: string, servicesNeeded: string[]): Vendor[] {
    return this.vendors.filter(v =>
      (v.countries_supported || []).includes(country) &&
      (servicesNeeded || []).some(s => (v.services_offered || []).includes(s))
    );
  }
}
