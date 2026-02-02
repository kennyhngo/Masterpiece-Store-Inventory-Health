import { Router } from "express";
import { productTrend } from "../../services/product/product.service.js";
import { handlePrismaError } from "../../utils/errorHandler.js";

const productTrendRouter = Router();

productTrendRouter.get("/:productId/trend", async (req, res) => {
  const { productId } = req.params;
  const days = Number(req.query.days ?? 7);

  if (Number.isNaN(days) || days <= 0) {
    return res.status(400).json({ error: "days must be a positive number" });
  }

  try {
    const sinceDate = new Date();
    const productIdAsNumber = Number(productId);

    sinceDate.setDate(sinceDate.getDate() - days);
    const trend = await productTrend(productIdAsNumber, days);
    return res.json({ productId, days, trend });
  } catch (error: any) {
    return handlePrismaError(res, error);
  }
});

export default productTrendRouter;