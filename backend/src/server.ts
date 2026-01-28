import express from "express";
import inventoryCountsRouter from "./routes/inventoryCounts.js";
import inventoryStatusRouter from "./routes/inventoryStatus.js";
import productTrendRouter from "./routes/productTrend.js";

const app = express();
app.use(express.json());
const PORT = 3000;

// Define routes
app.use("/inventory-counts", inventoryCountsRouter);
app.use("/stores", inventoryStatusRouter);
app.use("/products", productTrendRouter);

app.get("/health", (_, res) => {
  res.json({ status: "ok" });
});

app.listen(PORT, () => {
  console.log(`Server is runing on http://localhost:${PORT}`);
});

export default app;