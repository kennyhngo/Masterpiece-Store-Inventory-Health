import { useState, useEffect } from 'react';
import './App.css';

import InventoryStatusView from './components/Inventory.view';
import { AppData } from './components/Inventory.view';
import ProductTrendView from './components/productTrend.view';
import InventorySubmissionView from './components/inventorySubmission.view';



type View = 'inventory' | 'trend' | 'submit';

function App() {
  const [view, setView] = useState<View>('inventory');
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    AppData.refreshStores().then(() => setLoaded(true));
  }, []);

  return (
    <div style={{ fontFamily: 'system-ui, sans-serif', padding: '1rem' }}>
      <header style={{ marginBottom: '1rem', borderBottom: '1px solid #ddd', paddingBottom: '0.5rem' }}>
        <h1>Store Inventory Health</h1>

        <nav style={{ marginTop: '0.5rem' }}>
          <button
            onClick={() => setView('inventory')}
            disabled={!loaded}
          >
            Store Inventory Status
          </button>
          <button
            onClick={() => setView('trend')}
          >
            Product Trend
          </button>
          <button
            onClick={() => setView('submit')}
          >
            Submit Daily Counts
          </button>
        </nav>
      </header>

      <main>
        {view === "inventory" && <InventoryStatusView />}
        {view === "trend" && <ProductTrendView />}
        {view === "submit" && <InventorySubmissionView />}
      </main>
    </div>
  );
}

export default App;
