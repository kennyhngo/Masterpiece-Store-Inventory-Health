import { describe, it, expect, vi, beforeEach } from 'vitest';
import {
  getReplenishmentSuggestions,
  MAX_TOTAL_UNITS,
  LEAD_TIME_DAYS,
  SAFETY_STOCK_MULTIPLIER
} from '../src/services/store/replenishment.service.js';
import { prisma } from '../src/prisma.js';

vi.mock('../src/prisma.js', () => {
  return {
    prisma: {
      inventoryCount: {
        findMany: vi.fn()
      }
    }
  };
});

describe('getReplenishmentSuggestions', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('should suggest replenishment when quantity is below par level', async () => {
    const mockInventory = [
      {
        productId: 1,
        quantity: 10,
        product: { id: 1, name: 'Rose', parLevel: 30 }
      }
    ];
    vi.mocked(prisma.inventoryCount.findMany).mockResolvedValue(mockInventory as any);

    // par replenishment formula is
    // (par level - quantity) * safety multiplier

    const result = await getReplenishmentSuggestions(123);

    // (30 - 10) * multiplier
    expect(result.totalUnitsSuggested).toBe(20 * SAFETY_STOCK_MULTIPLIER);
    expect(result.assumptions).toEqual({
      leadTimeDays: LEAD_TIME_DAYS,
      maxTotalUnits: MAX_TOTAL_UNITS
    });

    expect(result.suggestions[0]?.productName).toEqual('Rose');
    expect(result.suggestions[0]?.suggestedOrder).toBe(20 * SAFETY_STOCK_MULTIPLIER);
  });

  it('should return empty suggestions if all items are above par level', async () => {
    const mockInventory = [
      {
        productId: 1,
        quantity: 30,
        product: { id: 1, name: 'Rose', parLevel: 10 }
      },
      {
        productId: 2,
        quantity: 15,
        product: { id: 2, name: 'Orchid', parLevel: 15 }
      }
    ];
    vi.mocked(prisma.inventoryCount.findMany).mockResolvedValue(mockInventory as any);

    const result = await getReplenishmentSuggestions(321);
    console.log(result);

    expect(result.suggestions).toHaveLength(0);
    expect(result.totalUnitsSuggested).toBe(0);
  });

  it('should downscale orders if they exceed MAX_TOTAL_UNITS', async () => {
    const mockInventory = [
      {
        productId: 5,
        quantity: 0,
        product: { id: 67, name: 'Expensive Flower', parLevel: 200 }
      }
    ];
    vi.mocked(prisma.inventoryCount.findMany).mockResolvedValue(mockInventory as any);

    const result = await getReplenishmentSuggestions(102);
    expect(result.totalUnitsSuggested).toBeLessThanOrEqual(MAX_TOTAL_UNITS);
    expect(result.suggestions[0]?.suggestedOrder).toBe(100);
  });
});