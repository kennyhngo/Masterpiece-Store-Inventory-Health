import type { InventoryStatus } from "../types/inventory.type.js";

export function calculateStatus(quantity: number, parLevel: number): InventoryStatus {
  if (quantity === 0) return "OUT OF STOCK";
  if (quantity < parLevel * 0.5) return "LOW";
  if (quantity > parLevel * 1.2) return "OVERSTOCKED";
  return "HEALTHY";
}
