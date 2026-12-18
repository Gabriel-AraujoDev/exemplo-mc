# Rede MC Admin Setup

## 1. Environment

Copy `backend/.env.example` to `backend/.env`. Set `DATABASE_URL` and generate a unique `SESSION_SECRET` with at least 32 random characters (for example, `node -e "console.log(require('crypto').randomBytes(48).toString('base64'))"`). Never commit `.env`.

## 2. Database migration

From `backend/`, run:

```powershell
npm.cmd install
# Run npm install first (not npm ci); it refreshes the existing package-lock.json for the new dependencies.
npm.cmd run db:setup
```

The migration creates `admin_users` and the PostgreSQL `sessions` table. Existing tables and records are preserved. The normal API startup also runs migrations idempotently.

## 3. Provision the first administrator

From `backend/`:

```powershell
npm.cmd run admin:create
```

Enter a username, email, and a unique password of at least 12 characters. The password is hashed with Argon2id. The CLI refuses to create a second administrator. There is no public registration endpoint.

## 4. Run the application

Run the API from `backend/` with `npm.cmd run dev`. Run the Vite frontend from the project root with `npm.cmd run dev` in a second terminal. Configure Vite to proxy `/api` to `http://localhost:3000`.

## 5. Security behavior

- Admin sessions are stored in PostgreSQL; session cookies are HttpOnly, SameSite=Lax and Secure in production.
- Login rotates the session ID. Logout destroys the server-side session.
- Mutating API requests require the session CSRF token and an exact allowed Origin/Referer.
- Login is rate limited; Helmet headers are enabled.
- All `/api/admin/*` endpoints enforce administrator authorization on the backend.
- Production requires HTTPS and an HTTPS `CLIENT_ORIGIN`.

Use HTTPS at the reverse proxy in production, set `NODE_ENV=production`, configure `CLIENT_ORIGIN` to the HTTPS frontend origin, and ensure the proxy forwards the original protocol. Do not expose the API or admin panel over plain HTTP in production.

## Tests

`npm.cmd test` runs the unit tests. The PostgreSQL integration suite is skipped unless `TEST_DATABASE_URL` points to a dedicated database whose name ends in `_test`; it clears the test administrator and session rows. Set that variable before running the suite. Never point it at your development or production database.
