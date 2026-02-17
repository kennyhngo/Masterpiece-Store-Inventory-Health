export type InventoryStatus =
  "OUT OF STOCK" |
  "LOW" |
  "HEALTHY" |
  "OVERSTOCKED";

export type InventoryStatusItem = {
  productId: number;
  productName: string;
  quantity: number;
  parLevel: number;
  status: InventoryStatus;
};

export type InventoryStatusResponse = {
  storeId: string;
  summary: InventoryStatusItem[];
};

export interface InventorySubmission {
  storeId: number;
  date: Date;
  counts: Array<{
    productId: number;
    quantity: number;
  }>;
}

export interface Store {
  id: number;
  name: string;
}