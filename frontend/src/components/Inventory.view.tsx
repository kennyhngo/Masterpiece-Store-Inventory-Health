import { useState, type SubmitEvent } from 'react';
import { getInventoryStatus } from '../api/client';
import type { InventoryStatus, InventoryStatusItem } from '../api/types/inventory.type';

interface InventoryRowProps {
  item: InventoryStatusItem;
}

const STATUS_COLORS: Record<InventoryStatus, string> = {
  'OUT OF STOCK': 'red',
  'LOW': 'orange',
  'HEALTHY': 'gray',
  'OVERSTOCKED': 'purple'
};

const InventoryRow = ({ item }: InventoryRowProps) => {
  const color = STATUS_COLORS[item.status];
  return (
    <tr>
      <td style={{ padding: '0.25rem 0.5rem', textAlign: 'center' }}>{item.productName}</td>
      <td style={{ padding: '0.25rem 0.5rem', textAlign: 'center' }}>{item.quantity}</td>
      <td style={{ padding: '0.25rem 0.5rem', textAlign: 'center' }}>{item.parLevel}</td>
      <td style={{ padding: '0.25rem 0.5rem', textAlign: 'center', color, fontWeight: 500 }}>{item.status}</td>
    </tr>
  );
};

function InventoryStatusView() {
  const [storeId, setStoreId] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [items, setItems] = useState<InventoryStatusItem[]>([]);

  async function handleSubmit(e: SubmitEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setItems([]);

    try {
      const inventoryData = await getInventoryStatus(Number(storeId));
      setItems(inventoryData.summary);
    } catch (error: any) {
      const errorMessage = (error instanceof Error) ? error.message : 'Failed to load inventory status';
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  }

  return (
    <section>
      <h2>Store Inventory Status</h2>
      <form onSubmit={handleSubmit} style={{ marginBottom: '1rem' }}>
        <label>
          Store ID:{' '}
          <input
            type='text'
            value={storeId}
            onChange={(e) => setStoreId(e.target.value)}
            style={{ marginRight: '0.5rem' }}
          />
        </label>
        <button type='submit' disabled={loading || !storeId.trim()}>
          {loading ? 'Loading...' : 'Load Inventory'}
        </button>
      </form>

      {error && (
        <div style={{ color: 'red', marginBottom: '1rem' }}>{error}</div>
      )}

      {items.length > 0 && (
        <table
          style={{
            width: '100%',
            borderCollapse: 'collapse',
            maxWidth: '800px'
          }}
        >
          <thead>
            <tr style={{ borderBottom: '1px solid #ccc' }}>
              <th style={{ textAlign: 'center' }}>Product</th>
              <th style={{ textAlign: 'center' }}>Quantity</th>
              <th style={{ textAlign: 'center' }}>Par Level</th>
              <th style={{ textAlign: 'center' }}>Status</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (<InventoryRow key={item.productId} item={item} />))}
          </tbody>
        </table>
      )}

      {!loading && !error && items.length === 0 && (
        <p style={{ color: '#555' }}>No inventory data loaded yet.</p>
      )}
    </section>
  );
}

export default InventoryStatusView;
