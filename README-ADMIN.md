# Rede MC — Admin Panel

The admin panel is served by the existing React/Vite frontend at `/admin`. The API runs in `backend/` and stores administrator accounts and sessions in PostgreSQL.

See [`backend/README-ADMIN.md`](backend/README-ADMIN.md) for database setup, environment variables, administrator provisioning, tests, and production security requirements. Run `npm.cmd install` in `backend/` first so the existing lockfile is refreshed for the new dependencies.

## Development

Terminal 1 (project root): `npm.cmd run dev`

Terminal 2 (project root): `npm.cmd run dev:api`

Admin login: `/admin/login`
