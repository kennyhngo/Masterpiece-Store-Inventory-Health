import { prisma } from "../prisma.js";
import type { InventorySubmission } from "../types/inventory.js";
import { AppError } from "../utils/errorHandler.js";
import { calculateStatus } from "../utils/inventory.util.js";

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

export async function summarizeStoreInventory(storeId: string) {
  const storeIdAsNumber = Number(storeId);
  const store = await prisma.store.findUnique({
    where: { id: storeIdAsNumber },
    include: {
      inventories: true
    }
  });

  if (!store) {
    throw new AppError("Store not found.", "P2003");
  }

  const latestCounts = await prisma.inventoryCount.findMany({
    where: { storeId: storeIdAsNumber },
    orderBy: { date: 'desc' },
    distinct: ["productId"],
    include: {
      product: true
    }
  });

  const inventory = latestCounts.map((count) => ({
    productId: count.productId,
    productName: count.product.name,
    quantity: count.quantity,
    parLevel: count.product.parLevel,
    status: calculateStatus(
      count.quantity,
      count.product.parLevel
    ),
  }));
  return inventory;
}
