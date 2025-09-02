"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
require("reflect-metadata");
const typeorm_1 = require("typeorm");
const clients_entity_1 = require("../src/modules/clients/clients.entity");
const project_entity_1 = require("../src/modules/projects/project.entity");
const vendor_entity_1 = require("../src/modules/vendors/vendor.entity");
const match_entity_1 = require("../src/modules/matches/entities/match.entity");
async function run() {
    const conn = await (0, typeorm_1.createConnection)({
        type: 'mysql',
        host: process.env.DB_HOST || 'localhost',
        port: Number(process.env.DB_PORT) || 3306,
        username: process.env.DB_USER || 'root',
        password: process.env.DB_PASSWORD || 'example',
        database: process.env.DB_NAME || 'expanders360',
        entities: [clients_entity_1.Client, project_entity_1.Project, vendor_entity_1.Vendor, match_entity_1.Match],
        synchronize: true,
    });
    console.log('Connected; no seed data added by default.');
    await conn.close();
}
run().catch(e => { console.error(e); process.exit(1); });
//# sourceMappingURL=seed.js.map