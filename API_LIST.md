# API List (summary)

- POST /api/auth/login
  - Body: { id, role } -> returns accessToken (demo)
- GET /api/clients
- GET /api/projects/:id
- POST /api/projects/:id/matches/rebuild
- GET /api/vendors
- POST /api/documents/upload
- GET /api/documents/search?q=...
- GET /api/documents/by-tag?tag=...
- GET /api/analytics/top-vendors?country=Egypt
