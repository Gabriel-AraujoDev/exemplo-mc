# Rede MC — PostgreSQL setup

The API now uses PostgreSQL as the source of truth for products, FAQs, news posts, rules, and team members. The old `src/data` files and the JSON product catalog are no longer used at runtime. The old `plans.js` entries were already duplicated in the product catalog, so they are stored once in `products`.

## 1. Configure the connection

Create `backend/.env` using `backend/.env.example` as a template:

```env
PORT=3000
CLIENT_ORIGIN=http://localhost:5173
DATABASE_URL=postgresql://usuario:senha@localhost:5432/rede_mc_db
DB_SSL=false
```

Replace `usuario` and `senha` with your PostgreSQL credentials. Keep this file private; do not commit it.

## 2. Install backend dependencies

In a terminal, enter the `backend` folder and run:

```powershell
cd backend
npm.cmd install
```

This installs the PostgreSQL driver (`pg`) and updates the lockfile.

## 3. Start the project

From the project root, use two terminals:

```powershell
npm.cmd run dev:api
```

```powershell
npm.cmd run dev
```

When the API starts, it creates the tables and inserts the initial content if it is not already present. You do not need to manually run SQL scripts.

## API endpoints

- `GET /api/health`
- `GET /api/products`
- `GET /api/products/:id`
- `GET /api/faqs`
- `GET /api/posts`
- `GET /api/rules`
- `GET /api/team`

The database must exist before starting the API. This project does not create the PostgreSQL database itself.
