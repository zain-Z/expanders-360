import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from 'typeorm';

@Entity('matches')
export class Match {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  project_id: string;

  @Column()
  vendor_id: string;

  @Column('float', { default: 0 })
  score: number;

  @CreateDateColumn({ type: 'timestamp' })
  created_at: Date;
}
