import type { InventoryStatusResponse } from "./types/inventory.type";
import type { ProductTrendResponse } from "./types/product.type";

const BASE_URL = '';

async function handleResponse<T>(res: Response): Promise<T> {
  if (!res.ok) {
    const text = await res.text().catch(() => '');
    throw new Error(text || `Request failed with status ${res.status}`);
  }
  return res.json() as Promise<T>;
}

export async function getHealth() {
  const res = await fetch(`${BASE_URL}/health`);
  return handleResponse<{ status: string; }>(res);
}

export async function getInventoryStatus(storeId: number) {
  const res = await fetch(`${BASE_URL}/stores/${storeId}/inventory-status`);
  return handleResponse<InventoryStatusResponse>(res);
}

export async function getProductTrend(productId: number, days: number) {
  const params = new URLSearchParams({ days: String(days) });
  const res = await fetch(`${BASE_URL}/products/${productId}/trend?${params.toString()}`);
  return handleResponse<ProductTrendResponse>(res);
}
