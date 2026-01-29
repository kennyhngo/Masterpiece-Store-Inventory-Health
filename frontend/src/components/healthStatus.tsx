import { useEffect, useState } from 'react';
import { getHealth } from '../api/client';

const HealthStatus = () => {
  const [health, setHealth] = useState<string>('');
  const [healthError, setHealthError] = useState<string | null>(null);

  useEffect(() => {
    getHealth()
      .then((data) => setHealth(data.status))
      .catch((err: Error) => setHealthError(err.message));
  });

  return (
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
  );
};

export default HealthStatus;