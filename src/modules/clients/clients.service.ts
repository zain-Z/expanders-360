import { Injectable } from '@nestjs/common';
import { Client } from './clients.entity';

@Injectable()
export class ClientsService {
  private clients: Client[] = [];

  findAll(): Client[] {
    return this.clients;
  }

  findOne(id: string): Client | null {
    return this.clients.find(c => c.id === id) || null;
  }
}
