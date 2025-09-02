import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('projects')
export class Project {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  client_id: string;

  @Column()
  country: string;

  @Column('simple-json', { nullable: true })
  services_needed: string[];

  @Column({ nullable: true })
  budget: number;

  @Column({ default: 'active' })
  status: string;
}
