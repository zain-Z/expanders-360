import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('vendors')
export class Vendor {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  name: string;

  @Column('simple-array', { nullable: true })
  countries_supported: string[];

  @Column('simple-array', { nullable: true })
  services_offered: string[];

  @Column('float', { nullable: true })
  rating: number;

  @Column('int', { nullable: true })
  response_sla_hours: number;
}
