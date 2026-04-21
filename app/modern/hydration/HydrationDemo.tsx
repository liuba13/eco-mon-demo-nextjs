'use client';

import { useState } from 'react';

export default function HydrationDemo() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <div className="info-box modern" style={{ marginTop: '2rem' }}>
        <h3>🎮 Інтерактивний лічильник</h3>
        <p>Client Component з useState:</p>
        <div style={{ fontSize: '2rem', margin: '1rem 0', textAlign: 'center' }}>
          Рахунок: <strong>{count}</strong>
        </div>
        <button 
          onClick={() => setCount(c => c + 1)}
          className="demo-button modern"
          style={{ display: 'block', margin: '0 auto' }}
        >
          Збільшити (+1)
        </button>
        <p style={{ 
          fontSize: '0.875rem', 
          marginTop: '1rem', 
          textAlign: 'center', 
          color: '#6b7280' 
        }}>
          💡 Ця кнопка працює тільки після гідратації React
        </p>
      </div>

      <div className="code-showcase" style={{ marginTop: '2rem' }}>
        <h3>📝 Client Component:</h3>
        <pre>{`'use client';

import { useState } from 'react';

export default function Demo() {
  const [count, setCount] = useState(0);
  
  return (
    <button onClick={() => setCount(c => c + 1)}>
      Count: {count}
    </button>
  );
}`}</pre>
        <p className="code-note">
          ✨ Директива use client робить компонент інтерактивним
        </p>
      </div>
    </div>
  );
}