import { prisma } from "../../prisma.js";
import type { ReplenishmentResult, ReplenishmentSuggestion } from "../../types/replenishment.type.js";

export const MAX_TOTAL_UNITS = 100;
export const LEAD_TIME_DAYS = 3;
export const SAFETY_STOCK_MULTIPLIER = 1.2;

export async function getReplenishmentSuggestions(storeId: number): Promise<ReplenishmentResult> {
  // Step 1: Fetch inventory count per product in store
  const inventory = await prisma.inventoryCount.findMany({
    where: { storeId },
    orderBy: { date: "desc" },
    distinct: ["productId"],
    include: { product: true }
  });

  // Step 2: Build replenishment suggestion
  let totalSuggested = 0;
  const suggestions = inventory.map((item) => {
    const { product, quantity } = item;
    if (quantity >= product.parLevel) {
      return null;
    }

    const suggestedOrder = Math.floor(
      (product.parLevel - quantity) * SAFETY_STOCK_MULTIPLIER
    );
    totalSuggested += suggestedOrder;

    return {
      productId: product.id,
      productName: product.name,
      onHand: quantity,
      parLevel: product.parLevel,
      suggestedOrder
    };
  }).filter(
    (suggestion): suggestion is ReplenishmentSuggestion => suggestion !== null
  );

  // Step 3: Apply max total order constraint
  if (totalSuggested > MAX_TOTAL_UNITS) {
    const downScale = MAX_TOTAL_UNITS / totalSuggested;
    suggestions.forEach((suggestion) => {
      suggestion.suggestedOrder = Math.floor(suggestion.suggestedOrder * downScale);
    });

    totalSuggested = suggestions.reduce(
      (sum, suggestion) => sum + suggestion.suggestedOrder,
      0
    );
  }

  return {
    storeId,
    assumptions: {
      leadTimeDays: LEAD_TIME_DAYS,
      maxTotalUnits: MAX_TOTAL_UNITS,
    },
    totalUnitsSuggested: totalSuggested,
    suggestions
  };
}
