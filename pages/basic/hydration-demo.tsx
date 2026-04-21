import { GetServerSideProps } from 'next';
import Head from 'next/head';
import { useState, useLayoutEffect } from 'react';

interface Props {
  serverTime: string;
}

export default function HydrationDemoPage({ serverTime }: Props) {
  const [count, setCount] = useState(0);
  const [mounted, setMounted] = useState(false);

  useLayoutEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
  }, []);

  const clientTime = mounted ? new Date().toISOString() : serverTime;

  return (
    <>
      <Head>
        <title>Гідратація | Екомоніторинг</title>
      </Head>

      <div className="container">
        <div className="page-header">
          <h1>Демонстрація гідратації</h1>
          <p className="method-badge">Server-Side + Client-Side</p>
        </div>

        <div className="info-box">
          <h3>🌊 Що таке гідратація?</h3>
          <p>
            React оживляє HTML, згенерований на сервері, додаючи обробники подій
            та роблячи його інтерактивним. До гідратації - просто HTML, після - повноцінний React.
          </p>
          <ol>
            <li>Сервер генерує HTML з даними</li>
            <li>Браузер отримує та показує HTML</li>
            <li>JavaScript завантажується</li>
            <li>React гідратує HTML (додає event listeners)</li>
            <li>Сторінка стає інтерактивною</li>
          </ol>
        </div>

        <div className="features-grid">
          <div className="feature-card">
            <h3>🖥️ Server Time</h3>
            <p style={{ fontSize: '1.25rem', margin: '1rem 0' }}>
              {new Date(serverTime).toLocaleString('uk-UA')}
            </p>
            <small style={{ color: '#6b7280' }}>
              Згенеровано на сервері в getServerSideProps
            </small>
          </div>

          <div className="feature-card">
            <h3>✅ Статус гідратації</h3>
            <p style={{ fontSize: '1.5rem', margin: '1rem 0' }}>
              {mounted ? '✅ Завершено' : '⏳ В процесі'}
            </p>
            <small style={{ color: '#6b7280' }}>
              {mounted ? 'React активний, сторінка інтерактивна' : 'Тільки HTML'}
            </small>
          </div>
        </div>

        {mounted && (
          <div className="feature-card" style={{ marginTop: '1rem' }}>
            <h3>💻 Client Time</h3>
            <p style={{ fontSize: '1.25rem', margin: '1rem 0' }}>
              {new Date(clientTime).toLocaleString('uk-UA')}
            </p>
            <small style={{ color: '#6b7280' }}>
              Встановлено після гідратації (тільки в браузері)
            </small>
          </div>
        )}

        <div className="info-box modern" style={{ marginTop: '2rem' }}>
          <h3>🎮 Інтерактивний лічильник</h3>
          <p>Працює тільки після гідратації:</p>
          <div style={{ fontSize: '2rem', margin: '1rem 0', textAlign: 'center' }}>
            Рахунок: <strong>{count}</strong>
          </div>
          <button 
            onClick={() => setCount(c => c + 1)}
            className="demo-button"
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
            💡 До гідратації ця кнопка не працювала - був просто статичний HTML
          </p>
        </div>

        <div className="code-showcase">
          <h3>📝 Як уникнути помилок гідратації:</h3>
          <pre>{`// ❌ НЕПРАВИЛЬНО - різний контент на сервері і клієнті
const [time, setTime] = useState('');
useEffect(() => setTime(new Date().toISOString()), []);
return <div>{time || 'Loading'}</div>; // Mismatch!

// ✅ ПРАВИЛЬНО - однаковий контент спочатку
const [mounted, setMounted] = useState(false);
useEffect(() => setMounted(true), []);

// Показуємо клієнтський контент ТІЛЬКИ після монтування
return (
  <div>
    {mounted ? <ClientOnlyContent /> : <ServerContent />}
  </div>
);`}</pre>
          <p className="code-note">
            ✨ Ключ: перший рендер на клієнті = рендер на сервері
          </p>
        </div>
      </div>
    </>
  );
}

export const getServerSideProps: GetServerSideProps = async () => {
  return {
    props: {
      serverTime: new Date().toISOString(),
    },
  };
};