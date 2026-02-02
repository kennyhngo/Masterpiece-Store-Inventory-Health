import { useState } from 'react';
import './App.css';

import InventoryStatusView from './components/Inventory.view';
import ProductTrendView from './components/productTrend.view';

type View = 'inventory' | 'trend';

function App() {
  const [view, setView] = useState<View>('inventory');

  return (
    <div style={{ fontFamily: 'system-ui, sans-serif', padding: '1rem' }}>
      <header style={{ marginBottom: '1rem', borderBottom: '1px solid #ddd', paddingBottom: '0.5rem' }}>
        <h1>Store Inventory Health</h1>

        <nav style={{ marginTop: '0.5rem' }}>
          <button
            onClick={() => setView('inventory')}
          >
            Store Inventory Status
          </button>
          <button
            onClick={() => setView('trend')}
          >
            Product Trend
          </button>
        </nav>
      </header>

      <main>
        {view === 'inventory' ? <InventoryStatusView /> : <ProductTrendView />}
      </main>
    </div>
  );
}

export default App;
