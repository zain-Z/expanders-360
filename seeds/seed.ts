import 'reflect-metadata';
import { createConnection } from 'typeorm';
import { Client } from '../src/modules/clients/clients.entity';
import { Project } from '../src/modules/projects/project.entity';
import { Vendor } from '../src/modules/vendors/vendor.entity';
import { Match } from '../src/modules/matches/entities/match.entity';

async function run() {
  const conn = await createConnection({
    type: 'mysql',
    host: process.env.DB_HOST || 'localhost',
    port: Number(process.env.DB_PORT) || 3306,
    username: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || 'example',
    database: process.env.DB_NAME || 'expanders360',
    entities: [Client, Project, Vendor, Match],
    synchronize: true,
  });

  console.log('Connected; no seed data added by default.');
  await conn.close();
}

run().catch(e => { console.error(e); process.exit(1); });
