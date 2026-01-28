export interface InventorySubmission {
  storeId: number;
  date: Date;
  counts: Array<{
    productId: number;
    quantity: number;
  }>;
}

export type InventoryStatus =
  "OUT OF STOCK" |
  "LOW" |
  "HEALTHY" |
  "OVERSTOCKED";
