import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity({ name: 'vendors' })
export class Vendor {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  name: string;

  @Column('simple-array', { nullable: true })
  countries_supported: string[];

  @Column('simple-array', { nullable: true })
  services_offered: string[];

  @Column('decimal', { nullable: true, default: 0 })
  rating: number;

  @Column('int', { nullable: true, default: 24 })
  response_sla_hours: number;
}
