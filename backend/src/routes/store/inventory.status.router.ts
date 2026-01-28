import { Router } from "express";
import { handlePrismaError } from "../../utils/errorHandler.js";

import { summarizeStoreInventory } from "../../services/store/inventory.service.js";

const inventoryStatusRouter = Router();

inventoryStatusRouter.get("/:storeId/inventory-status", async (req, res) => {
  const { storeId } = req.params;

  try {
    const summary = await summarizeStoreInventory(Number(storeId));
    return res.json({ storeId, summary });
  } catch (error: any) {
    return handlePrismaError(res, error);
  }
});

export default inventoryStatusRouter;