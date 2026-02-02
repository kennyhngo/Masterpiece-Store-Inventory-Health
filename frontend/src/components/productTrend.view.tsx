import { useState, type SubmitEvent } from "react";

import { getProductTrend } from "../api/client";
import type { ProductTrendPoint } from "../api/types/product.type";

function formatDate(date: string) {
  return new Date(date).toLocaleDateString();
}

function ProductTrendView() {
  const [productId, setProductId] = useState<string>('1');
  const [days, setDays] = useState<string>('7');
  const [points, setPoints] = useState<ProductTrendPoint[]>([]);

  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: SubmitEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setPoints([]);

    try {
      const productIdAsNumber = Number(productId);
      const daysAsNumber = Number(days);
      const trendData = await getProductTrend(productIdAsNumber, daysAsNumber);

      if (trendData.trend.length === 0) {
        throw new Error(`No trend data for product ${productId}`);
      }
      setPoints(trendData.trend);
    } catch (error: any) {
      setError(error.message ?? 'Failed to load product trend');
    } finally {
      setLoading(false);
    }
  }

  return (
    <section>
      <form onSubmit={handleSubmit} style={{ marginBottom: '1rem' }}>
        <label style={{ marginRight: '0.5rem' }}>
          Product ID:{' '}
          <input
            type='number'
            min={1}
            value={productId}
            onChange={(e) => setProductId(e.target.value)}
            style={{ width: '80px' }}
          />
        </label>
        <label style={{ marginRight: '0.5rem' }}>
          Days:{' '}
          <input
            type='number'
            min={1}
            value={days}
            onChange={(e) => setDays(e.target.value)}
            style={{ width: '80px' }}
          />
        </label>
        <button
          type='submit'
          disabled={loading || !productId || !days.trim()}
        >
          {loading ? 'Loading...' : 'Load Trend'}
        </button>
      </form>

      {error && (
        <div style={{ color: 'red', marginBottom: '1rem' }}>{error}</div>
      )}

      {points.length > 0 && (
        <table
          style={{
            width: '100%',
            borderCollapse: 'collapse',
            maxWidth: '600px'
          }}>
          <thead>
            <tr>
              <th style={{ borderBottom: '1px solid #ccc', textAlign: 'left' }}>
                Date
              </th>
              <th style={{ borderBottom: '1px solid #ccc', textAlign: 'right' }}>
                Quantity
              </th>
            </tr>
          </thead>
          <tbody>
            {points.map((point, idx) => (
              <tr key={`${point.date}-${idx}`}>
                <td style={{ padding: '0.25rem 0.5rem' }}>
                  {formatDate(point.date)}
                </td>
                <td style={{
                  padding: '0.25rem 0.5rem',
                  textAlign: 'right'
                }}>
                  {point.quantity}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {!loading && !error && points.length === 0 && (
        <p style={{ color: '#555' }}>No trend data loaded yet.</p>
      )}
    </section>
  );
}

export default ProductTrendView;