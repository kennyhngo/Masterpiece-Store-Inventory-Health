# Roadmap Progress Steps + Thinking

## Prerequisites

### Install/Update Required Libraries

- Brew (MacOS)
- Node.js
- PostgreSQL
- Prisma

## Backend

### Prisma

1. Install Prisma in `backend` subfolder
    1. Configure prisma.config.ts
    2. Add seed option inside migrations
    3. Install dotenv
    4. Type check to satisfy PrismaConfig
2. Modify `backend/package.json`
    - Change `types: "commonjs"` to `types: "modules"`
3. Modify `backend/.env`
    1. Change DATABASE_URL to format: `"postgresql://USER@localhost:PORT/NAME?schema=public"`
        - USER: can be found running cmd `whoami`
        - PORT: where psql db is running, default 5432
        - NAME: name of desired database for project
4. Create schemas in `backend/prisma/schema.prism`
    1. Once schema is created, migrate using `npx prisma migrate dev --name init`
    2. Create initial data seed in `backend/prisma/seed.ts`
    3. Edit package.json and create new key value pair: `prisma: { "seed": "ts-node prisma/seed.ts" }`
    4. Generate seed with `npx prisma db seed`
    5. Verify manually that table and data created using `npx prisma studio`

### Nodejs (src)

1. Install Typescript and related dependencies
2. Initialize TS backend (tsx npm --init)
3. Install Prisma (ORM)
    1. Configure database connection
    2. Edit `DATABASE_URL` inside `.env` file to setup database

## Data Model + Database Setup
