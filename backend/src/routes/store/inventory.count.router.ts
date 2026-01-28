import { Router } from "express";

import type { InventorySubmission } from "../../types/inventory.type.js";
import { handlePrismaError } from "../../utils/errorHandler.js";

import { recordInventoryCounts } from "../../services/store/inventory.service.js";

const inventoryCountsRouter = Router();

inventoryCountsRouter.post("/", async (req, res) => {
  const submission: InventorySubmission = req.body;
  try {
    const result = await recordInventoryCounts(submission);
    return res.status(201).json({
      message: "Inventory recorded",
      recordsCreated: result.count,
    });
  } catch (error: any) {
    return handlePrismaError(res, error);
  }
});

export default inventoryCountsRouter;