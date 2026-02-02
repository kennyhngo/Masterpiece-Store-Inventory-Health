import { prisma } from "../../prisma.js";
import type { InventorySubmission } from "../../types/inventory.type.js";
import { AppError } from "../../utils/errorHandler.js";
import { calculateStatus } from "../../utils/inventory.util.js";

export async function recordInventoryCounts(submission: InventorySubmission) {
  const { storeId, date, counts } = submission;
  return await prisma.inventoryCount.createMany({
    data: counts.map((item) => ({
      storeId,
      productId: item.productId,
      date: new Date(date),
      quantity: item.quantity,
    })),
  });
}

export async function summarizeStoreInventory(storeId: number) {
  const store = await prisma.store.findUnique({
    where: { id: storeId },
    include: {
      inventories: true
    }
  });

  if (!store) {
    throw new AppError("Store not found", "STORE_NOT_FOUND", 404);
  }

  const latestCounts = await prisma.inventoryCount.findMany({
    where: { storeId: storeId },
    orderBy: { date: 'desc' },
    distinct: ["productId"],
    include: {
      product: true
    }
  });

  return latestCounts.map((count) => ({
    productId: count.productId,
    productName: count.product.name,
    quantity: count.quantity,
    parLevel: count.product.parLevel,
    status: calculateStatus(
      count.quantity,
      count.product.parLevel
    ),
  }));
}
