import { Router } from "express";

import { getReplenishmentSuggestions } from "../../services/store/replenishment.service.js";
import { handlePrismaError } from "../../utils/errorHandler.js";

const replenishmentRouter = Router();

replenishmentRouter.get("/:storeId/replenishment-suggestions", async (req, res) => {
  const storeId = Number(req.params.storeId);
  if (Number.isNaN(storeId)) {
    return res.status(400).json({ error: "Invalid store id" });
  }

  try {
    const replenishmentSuggestions = await getReplenishmentSuggestions(storeId);
    return res.status(200).json(replenishmentSuggestions);
  } catch (error: any) {
    return handlePrismaError(res, error);
  }
});

export default replenishmentRouter;
