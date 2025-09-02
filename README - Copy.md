# Expanders360 - Backend (fixed skeleton)

This is a minimal, fixed NestJS backend skeleton prepared to compile cleanly and run with Docker + docker-compose.
It contains:
- TypeORM entities for clients, projects, vendors, matches (MySQL)
- Mongoose schema for research documents (MongoDB)
- Matches logic, Analytics endpoint, Notifications mock, Scheduler stub
- Dockerfile and docker-compose to run MySQL + Mongo + app
- `wait-for-dbs.sh` to ensure databases are ready before the app starts

Quick start (requires Docker):
1. Copy `.env.example` to `.env` and adjust values.
2. Build & run (from project root):
   ```bash
   docker compose build --no-cache
   docker compose up
   ```
3. API endpoints:
   - POST /projects/:id/matches/rebuild
   - GET /analytics/top-vendors?country=COUNTRYCODE
   - Documents endpoints: POST /documents, GET /documents?tag=...

