import express from "express";

import inventoryCountsRouter from "./routes/store/inventory.count.router.js";
import inventoryStatusRouter from "./routes/store/inventory.status.router.js";
import replenishmentRouter from "./routes/store/replenishment.router..js";

import productTrendRouter from "./routes/product/trend.router.js";

const app = express();
app.use(express.json());
const PORT = 3000;

// Define routes
app.use("/inventory-counts", inventoryCountsRouter);
app.use("/stores", inventoryStatusRouter);
app.use("/stores", replenishmentRouter);

app.use("/products", productTrendRouter);

app.get("/health", (_, res) => {
  res.json({ status: "ok" });
});

app.listen(PORT, () => {
  console.log(`Server is runing on http://localhost:${PORT}`);
});

export default app;