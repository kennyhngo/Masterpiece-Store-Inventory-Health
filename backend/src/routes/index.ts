import { Router } from "express";
const rootRouter = Router();

// /stores
import inventoryCountsRouter from "./store/inventory.count.router.js";
import inventoryStatusRouter from "./store/inventory.status.router.js";
import replenishmentRouter from "./store/replenishment.router..js";
rootRouter.use('/inventory-counts', inventoryCountsRouter);
rootRouter.use('/stores', inventoryStatusRouter);
rootRouter.use('/stores', replenishmentRouter);

// /products
import productTrendRouter from "./product/trend.router.js";
rootRouter.use('/products', productTrendRouter);

export default rootRouter;
