import { useState } from "react";

import type { InventorySubmission } from "../api/types/inventory.type";
import { submitInventoryCounts } from "../api/client";

export default function InventorySubmissionView() {
  const [storeId, setStoreId] = useState<string>('1');
  const [productId, setProductId] = useState<string>('1');
  const [quantity, setQuantity] = useState<string>('0');

  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(false);

  const handleSubmit = async () => {
    const storeIdAsNumber = Number(storeId);
    const productIdAsNumber = Number(productId);
    const quantityAsNumber = Number(quantity);

    const submission: InventorySubmission = {
      storeId: storeIdAsNumber,
      date: new Date(),
      counts: [
        {
          productId: productIdAsNumber,
          quantity: quantityAsNumber
        }
      ],
    };

    try {
      setLoading(true);
      setError(null);

      const result = await submitInventoryCounts(submission);
      setMessage(`Success! ${result.recordsCreated} records created.`);
    } catch (error: any) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section>
      <div style={{ marginBottom: "0.5rem" }}>
        <label>
          Store ID:
          <input
            type="number"
            min={1}
            value={storeId}
            onChange={(e) => setStoreId(e.target.value)}
            style={{ marginLeft: "0.5rem" }}
          />
        </label>
      </div>

      <div style={{ marginBottom: "0.5rem" }}>
        <label>
          Product ID:
          <input
            type="number"
            min={1}
            value={productId}
            onChange={(e) => setProductId(e.target.value)}
            style={{ marginLeft: "0.5rem" }}
          />
        </label>
      </div>

      <div style={{ marginBottom: "0.5rem" }}>
        <label>
          Quantity:
          <input
            type="number"
            min={1}
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
            style={{ marginLeft: "0.5rem" }}
          />
        </label>
      </div>

      <button onClick={handleSubmit} disabled={loading}>
        {loading ? "Submitting..." : "Submit Inventory"}
      </button>

      {message && <p style={{ color: "green" }}>{message}</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}
    </section>
  );
}