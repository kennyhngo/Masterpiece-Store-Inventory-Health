import { beforeEach, describe, it, expect, vi } from 'vitest';
import { prisma } from '../src/prisma.js';

import { AppError } from '../src/utils/errorHandler.js';
import { summarizeStoreInventory } from '../src/services/inventory.service.js';

vi.mock('../src/prisma.js', () => {
  return {
    prisma: {
      store: {
        findUnique: vi.fn(),
      },
      inventoryCount: {
        findMany: vi.fn(),
      }
    },
  };
});

describe('summarizeStoreInventory', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('should throw an AppError if store if not found', async () => {
    vi.mocked(prisma.store.findUnique).mockResolvedValue(null);

    const invalidStoreId = "-1";
    const invalidStoreIdAsNumber = Number(invalidStoreId);
    await expect(summarizeStoreInventory(invalidStoreId))
      .rejects.toThrow(AppError);

    expect(prisma.store.findUnique).toBeCalledWith({
      where: { id: invalidStoreIdAsNumber },
      include: { inventories: true }
    });
  });

  it('should return store data if store exists', async () => {
    const mockStore = { id: 1, name: "Test Store" };
    vi.mocked(prisma.store.findUnique).mockResolvedValue(mockStore);

    const storeId = "0";
    const productId = 101;

    const mockCount = [{
      id: 0,
      storeId: Number(storeId),
      date: new Date(),
      productId: productId,
      quantity: 10,
      product: { name: 'TestRose', parLevel: 5 }
    }];
    vi.mocked(prisma.inventoryCount.findMany).mockResolvedValue(mockCount);

    const result = await summarizeStoreInventory(storeId);
    expect(result).toHaveLength(1);
    expect(result[0]).toEqual({
      productId: 101,
      productName: "TestRose",
      quantity: 10,
      parLevel: 5,
      status: "OVERSTOCKED"
    });
  });
});
