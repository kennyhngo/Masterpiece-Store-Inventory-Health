# Store Inventory Health System
MVP of a store inventory health system built for regional managers of a retail flower chain.

The system allows:
- Stores to submit daily on-hand inventory counts
- Managers to view inventory system by store and product
- Managers to view simple inventory trends
- Generate replenishment suggestions based on current stock and constraints

## Tech Stack

### Architecture
N-tier, client-server.

### Backend
| function | choice    |
| -------- | --------- |
| language | [![TSX](https://img.shields.io/badge/TSX-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/docs/handbook/typescript-in-5-minutes.html) |
| DB       | [![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?logo=postgresql&logoColor=white)](https://www.postgresql.org/docs/current/tutorial-start.html) |
| orm      | [![Prisma](https://img.shields.io/badge/Prisma-2D3748?logo=prisma&logoColor=white)](https://www.prisma.io/docs/getting-started) |
| router   | [![ExpressJS](https://img.shields.io/badge/Express.js-000000?logo=express&logoColor=white)](https://expressjs.com/en/starter/installing.html) |
| runtime  | [![Bun.sh](https://img.shields.io/badge/Bun.sh-000000?logo=bun&logoColor=white)](https://bun.sh/docs/installation) |

### Frontend
| function | choice |
| -------- | ------ |
| language | [![TSX](https://img.shields.io/badge/TSX-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/docs/handbook/typescript-in-5-minutes.html) |
| ui lib   | [![React](https://img.shields.io/badge/React-20232A?logo=react&logoColor=61DAFB)](https://react.dev/learn) |
| bundler  | [![Vite](https://img.shields.io/badge/Vite-646CFF?logo=vite&logoColor=FFD62E)](https://vitejs.dev/guide/) |

## Setup
### Prerequisites
- Clone repo
- https://bun.sh
- PostgreSQL : or better still, Docker, and use the suggested `docker run` command here:

> if you have not done so, you should create a postgres environment with an empty database called `inventory_health`
> you could use docker and the following commands:
> ```bash
> docker run -p 5432:5432 --name kenny-ngo -e POSTGRES_PASSWORD=zzz -d postgres postgres:18.1-alpine3.23
> # note that in this approach, the default db user is `postgresl`
> # docs: https://hub.docker.com/_/postgres
> ```

### Backend Setup
```bash
cd backend

# Install package and dependencies
bun i
```

Create `.env` file and path to PostgreSQL database
> ```bash
> # File: backend/.env
>
> # example database url
> # DATABASE_URL="postgresql://USER@localhost:PORT/inventory_health?schema=public"
> DATABASE_URL="postgresql://postgres@localhost:5432/inventory_health?schema=public"
>
> # backend express.js port
> PORT=3000
> ```

```bash
# ensure you are in project home directory
cd backend
Set up the database schema and seed data. The seed data creates 2 stores, several products, and 7 days of product.
bun run prisma migrate dev
bun run prisma generate # you may need to re-run this if node_modules gets cleared; the generated prisma code lives in there.
bun run prisma db seed

#optionally, to launch prisma studio (helps to grok schema, and confirm proper functioning)
bun run prisma studio

# Then finally start the backend server
./bin/backend.sh server
```

### Frontend Setup
```bash
cd frontend
# Install package and dependencies
bun i

#Start frontend server
bun dev
```
