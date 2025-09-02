import { Entity, Column, PrimaryGeneratedColumn, ManyToOne, JoinColumn } from 'typeorm';
import { Client } from '../../clients/entities/client.entity';

@Entity({ name: 'projects' })
export class Project {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  client_id: string;

  @Column()
  country: string;

  @Column('simple-json', { nullable: true })
  services_needed: string[];

  @Column('decimal', { nullable: true })
  budget: number;

  @Column({ default: 'active' })
  status: string;
}
