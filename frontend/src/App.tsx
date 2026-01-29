import './App.css';
import HealthStatus from './components/healthStatus';

function App() {
  return (
    <div style={{ fontFamily: 'system-ui, sans-serif', padding: '1rem' }}>
      <header style={{ marginBottom: '1rem', borderBottom: '1px solid #ddd', paddingBottom: '0.5rem' }}>
        <h1>Store Inventory Health</h1>
        <HealthStatus />
      </header>
    </div>
  );
}

export default App;
