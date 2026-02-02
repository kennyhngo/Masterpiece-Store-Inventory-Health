import { prisma } from "../../prisma.js";

export async function productTrend(productId: number, days: number) {
  const sinceDate = new Date();
  sinceDate.setDate(sinceDate.getDate() - days);
  return await prisma.inventoryCount.findMany({
    where: {
      productId: productId,
      date: {
        gte: sinceDate
      },
    },
    orderBy: {
      date: "asc"
    },
    select: {
      date: true,
      quantity: true
    },
  });
}