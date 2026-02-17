import type { Store, InventorySubmission, InventoryStatusResponse } from "./types/inventory.type";
import type { ProductTrendResponse } from "./types/product.type";

const BASE_URL = '/api';

async function handleResponse<T>(res: Response): Promise<T> {
  if (!res.ok) {
    let message = `Error ${res.status}: ${res.statusText}`;

    // Attempt to parse body as JSON, otherwise get raw text
    try {
      const data = await res.json();
      message = data.error || data.message || message;
    } catch {
      const text = await res.text().catch(() => '');
      if (text) message = text;
    }
    throw new Error(message);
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

export async function submitInventoryCounts(
  submission: InventorySubmission
): Promise<{ message: string; recordsCreated: number; }> {
  return fetch(`${BASE_URL}/inventory-counts`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(submission),
  }).then((res) => handleResponse<{ message: string; recordsCreated: number; }>(res));
}

export async function getStores() {
  const res = await fetch(`${BASE_URL}/stores/get-names`);
  return handleResponse<Store[]>(res);
}