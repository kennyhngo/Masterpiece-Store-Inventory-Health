# Store Inventory Health System

MVP of a store inventory health system built for regional managers of a retail flower chain.

The system allows:

- Stores to submit daily on-hand inventory counts
- Managers to view inventory system by store and product
- Managers to view simple inventory trends
- Generate replenishment suggestions based on current stock and constraints

## Tech Stack

### Frontend

- React
- TypeScript
- Vite

### Backend

- Node.js
- TypeScript
- Express
- Prisma ORM

### Database

- PostgreSQL

## Usage

### Prerequisites

- Clone repo
- Node.js (v20.19.0+)
- PostgreSQL
- npm or pnpm

### Backend Setup

Install package and dependencies
```bash
cd backend
npm install
```

Create `.env` file and path to PostgreSQL database
```bash
# File: backend/.env

# example database url
DATABASE_URL="postgresql://USER@localhost:PORT/inventory_health?schema=public"

# backend express.js port
PORT=3000
```

Set up the database schema and seed data. The seed data creates 2 stores, several products, and 7 days of product.
```bash
# ensure you are in project home directory
./bin/prisma.sh migrate
./bin/prisma.sh seed
```

Then finally start the backend server
```bash
./bin/backend.sh server
```

### Frontend Setup

Install package and dependencies
```bash
cd frontend
npm install
```

Start frontend server
```bash
# ensure you are in project home directory
./bin/frontend.sh run
```
