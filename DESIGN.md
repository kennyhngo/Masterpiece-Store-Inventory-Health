# Design Notes

## Data Model Rationale

The core models are store, product, and inventory count. Inventory stores daily snapshots to simplify the current state and simplify daily trend analysis.

A unique constraint on `(storeId, productId, date)` prevents duplicate submissions since inventory is recorded on a daily basis, so there should be one inventory record per store and product data pair.

The PAR level is stored with the product information. This simplifies the MVP and avoids any potential calculation that may have been needed. This can be extended to per-store override later, allowing the product par level to be the default value. This allows the data to account for demand fluctuation on an area/region basis.

## Architecture

### High Level Overview
```
Frontend [ React + TypeScript ]
->
-> HTTP (JSON) request
->
Backend [ Node.js. + Express API ]
->
-> Prisma ORM
->
Database [ PostgreSQL ]
```

This structure was setup because of project simplicity and ease of setup. Many developers should be familiar with this tech stack. It makes it very easy to produce a MVP within hours.

### Backend Architecture

```
prisma/
src/
|- routes/
|- services/
|- types/
|- utils/
|- prisma.ts
|- server.ts
```

Responsibilities by layers:

1. Routes
    - Parse and validate input requests
    - Translate data results into HTTP responses
2. Services
    - Inventory status classification
    - Product trend computation
    - Replenishment suggestion logic
    - Runs deterministically and testable in isolation
3. Types
    - Define type and interfaces
    - Control how data is shaped
    - Makes refactor safer
4. Utils
    - Reusable functions across project

### Frontend Architecture

```
src/
|- api/
|- components/
|- App.tsx
```

Responsibilities per folder

1. API
    - Call and form data retrieved from API endpoints
    - Handle HTTP responses
2. Components
    - Separate UI composition for rendering elements

## Notable Trade-offs and Simplifications

To keep the MVP simple, there were many features that were omitted such as:

- Authentication
- Role-based access (member vs manager vs admin)
- Background jobs
- Advanced forecasting for replenishment suggestions
- Per-store par level customization for products
- UI and accessibility

## 3 More Days

If I had 3 more days (24 work hours) to work on this, I would implement the following in this approximate order:

1. Create a new data model for users for username and password authentication with role management
2. Create a scheduled background job for order replenishment
3. Implement integration testing
4. Move inline css styling to a .css file