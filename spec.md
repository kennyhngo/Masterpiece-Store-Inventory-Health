# Store Inventory Health System
Imagine we're working together, building a small **“Store Inventory Health”** tool for regional managers of a retail chain.

Managers need to:
1. Collect **daily product counts** from stores
2. See which products are **overstocked / healthy / low / out of stock**
3. Generate **suggested replenishment orders** for items likely to stock out

You should spend **around 10 hours**. It’s expected that you will adjust scope strategically and call out anything omitted.

## **Requirements**
**Tech stack**
- Frontend: **React**
- Language: **TypeScript** (required front and back)
- Database: **PostgreSQL**
- **Backend/runtime: your choice** (Node, Bun, Deno, etc.)

#### **1. Web UI (React + TypeScript)**
Provide a simple UI for:
- **Store users**: submit today’s on-hand counts for products
- **Managers**:
  - View inventory **status by store & product**
  - View at least **one basic trend** (e.g. last 7 days of counts) for a product

Styling does not need to be polished - clarity over aesthetics.

#### **2. Backend & Data Model (TypeScript + Postgres)**
Model at minimum:
- **Stores**
- **Products**
- **Daily inventory counts**
- **par/target level** per product (global or per-store; defaults / fallbacks? dynamic based on trends?)

Provide endpoints (or equivalent) to:
- Submit daily counts
- Fetch inventory status for a store
- Fetch a simple trend for a product

Use PostgreSQL as the system of record (ORM or query builder is up to you).
#### **3. Replenishment Suggestions**
Implement an endpoint or job that:
- Identifies products **below par**
- Suggests a **replenishment quantity**
- Includes **at least one additional real-world constraint**, e.g.:
  - Assumed **lead time** (e.g. 3 days)
  - A **max total order quantity** per store
  - **Shelf capacity** / maximum stock per item

Logic doesn’t need to be perfect - just sensible, explainable, and not a single monolithic function.

#### **4. Basic Operations Concern**
Include at least **one** of the following:
- Simple **logging** (what is logged and why)
- Clear **error handling** and meaningful error responses
- A **health/check endpoint** or a way to tell the replenishment logic last ran successfully

## **Documentation & Notes**
Please include:
1. **README**
   - How to run the frontend and backend
   - How to set up the Postgres schema
   - Any seeds, scripts, or commands
2. **Short design notes (1 to 2 pages max)**
   - Data model rationale
   - Architecture overview (runtime you chose + why)
   - Notable trade-offs and simplifications
   - What you’d do with **3 more days**
3. **Process & testing notes**
   - The rough sequence of steps you took
   - What you tested and why (automated or manual)
4. **AI usage**
   - If you used tools like GitHub Copilot or ChatGPT, briefly note:
     - Where they were helpful
     - Where you discarded or rewrote AI suggestions

## **How We’ll Evaluate**
We’ll focus on:
- Your **runtime choice** and justification
- How you **modeled the domain** and structured APIs
- Code clarity and maintainability (React + TypeScript + Postgres)
- How you **manage scope** and make trade-offs under a timebox
- How well you **communicate assumptions and reasoning**

Feel free to reach out to me if you have questions!