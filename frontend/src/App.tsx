import { useEffect, useState } from 'react';
import './App.css';

import { getHealth } from './api/client';

function App() {
  const [health, setHealth] = useState<string>('');
  const [healthError, setHealthError] = useState<string | null>(null);

  useEffect(() => {
    getHealth()
      .then((data) => setHealth(data.status))
      .catch((err: Error) => setHealthError(err.message));
  }, []);

  return (
    <div style={{ fontFamily: 'system-ui, sans-serif', padding: '1rem' }}>
      <header style={{ marginBottom: '1rem', borderBottom: '1px solid #ddd', paddingBottom: '0.5rem' }}>
        <h1>Store Inventory Health</h1>
        <p style={{ fontSize: '0.9rem', color: '#555' }}>
          Backend status:{' '}
          {health ? (
            <span style={{ color: 'green' }}>{health}</span>
          ) : healthError ? (
            <span style={{ color: 'red' }}>{healthError}</span>
          ) : (
            'Checking...'
          )}
        </p>
      </header>
    </div>
  );
}

export default App;
