import { useState } from 'react';
import './App.css';
import HealthStatus from './components/healthStatus';
import InventoryStatusView from './components/Inventory.view';

type View = 'inventory' | 'trend';

function App() {
  const [view, setView] = useState<View>('inventory');

  return (
    <div style={{ fontFamily: 'system-ui, sans-serif', padding: '1rem' }}>
      <header style={{ marginBottom: '1rem', borderBottom: '1px solid #ddd', paddingBottom: '0.5rem' }}>
        <h1>Store Inventory Health</h1>
        <HealthStatus />

        <nav style={{ marginTop: '0.5rem' }}>
          <button
            onClick={() => setView('inventory')}
            style={{ marginRight: '0.5rem', fontWeight: view === 'inventory' ? 'bold' : 'normal' }}
          >
            Store Inventory Status
          </button>
          <button
            onClick={() => setView('trend')}
            style={{ fontWeight: view === 'trend' ? 'bold' : 'normal' }}
          >
            Product Trend
          </button>
        </nav>
      </header>

      <main>
        {view === 'inventory' ? <InventoryStatusView /> : <HealthStatus />}
      </main>
    </div>
  );
}

export default App;
