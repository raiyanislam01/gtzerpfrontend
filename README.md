# GreenTech Zone ERP

A responsive Next.js App Router frontend and a separate Express/Mongoose API for the GreenTech Zone ERP demo. The frontend uses React, TypeScript, Redux Toolkit, and a JSON seed model. The API stores records in MongoDB and uses JWT for API authentication.

## Frontend

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). For production, run `npm run build` then `npm run start`.

Demo credentials:

- Admin: `admin@greentechzone.com` / `1234@Admin`
- Staff: `user@greentechzone.com` / `1234@User`

The frontend connects to the Express API through a same-origin Next.js proxy at `/backend/api/v1`. The proxy reads `API_BASE_URL` from the Next environment or `API/.env`, keeps the API JWT in an HTTP-only cookie, and forwards authenticated requests. API records, filters, cursor pagination, dashboard summaries, CRUD operations, and workflow actions are used by the UI. Redux holds the active workspace view; MongoDB is the source of truth in API mode. If the API cannot be reached, sign-in displays the connection error instead of silently switching to browser-only writes. Payment proof currently records metadata/filename only; file bytes are not uploaded.

## API

The API is a separate Node.js service in [`API/`](./API/README.md). It reads `PORT`, `API_BASE_URL`, `JWT_SECRET`, `MONGODB_URI`, and optional `CLIENT_ORIGIN` from `API/.env`. `API_BASE_URL` is the URL used by the Next.js proxy (for example, `http://127.0.0.1:5000`). The local `.env` is excluded from source control; use `API/.env.example` as a safe template.

```bash
cd API
npm install
npm run seed
npm run dev
```

Seeding upserts the records from `data/demo.json`, preserves public IDs for relationships, and hashes user passwords in MongoDB. The API provides JWT login, role-checked CRUD, indexed text search, allow-listed filters, cursor pagination, audit logs, and a dashboard aggregation with `$lookup` joins. See the API README for endpoints and query parameters.

Run the API and Next.js frontend in separate terminals. Seed MongoDB before signing in; the API owns demo authentication and persistence. The credentials above are seeded demo accounts and should not be treated as production credentials.

## Data model

Initial records live in [`data/demo.json`](./data/demo.json). IDs link customers, suppliers, products, documents, inventory movements, vouchers, employees, attendance, and leave records. The API stores each resource as a flexible `Record` document (`kind`, `recordId`, and `data`) so the model can evolve with the future database design.
