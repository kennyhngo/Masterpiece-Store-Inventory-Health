import { beforeEach, describe, it, expect, vi } from "vitest";
import { prisma } from "../src/prisma.js";

import { productTrend } from "../src/services/product/product.service.js";

vi.mock('../src/prisma.js', () => {
  return {
    prisma: {
      inventoryCount: {
        findMany: vi.fn()
      }
    }
  };
});

describe('productTrend', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-01-20'));
  });

  it('should query inventory counts for the last 7 days', async () => {
    const productId = "101";
    const days = 7;

    const mockData = [{ date: new Date(), quantity: 10 }];
    vi.mocked(prisma.inventoryCount.findMany).mockResolvedValue(mockData as any);

    await productTrend(productId, days);
    expect(prisma.inventoryCount.findMany).toHaveBeenCalledWith({
      where: {
        productId: Number(productId),
        date: {
          gte: new Date('2026-01-13')
        }
      },
      orderBy: { date: "asc" },
      select: { date: true, quantity: true }
    });
  });
});