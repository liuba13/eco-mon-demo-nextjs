import { getAllStations } from '../../../lib/api';

export const metadata = {
  title: 'Статистика (ISR) | Екомоніторинг',
};

// 👇 Це ISR - оновлюється кожні 60 секунд
export const revalidate = 60;

export default async function StatsPage() {
  const stations = getAllStations();
  const activeStations = stations.filter(s => s.status === 'active').length;
  const lastUpdate = new Date().toISOString();

  return (
    <div className="container">
      <div className="page-header">
        <div>
          <h1>Статистика (ISR)</h1>
          <p className="method-badge modern">Метод: ISR (revalidate: 60s)</p>
        </div>
      </div>

      <div className="info-box modern">
        <h3>🔄 Що таке ISR?</h3>
        <p>
          Сторінка генерується статично, але ОНОВЛЮЄТЬСЯ кожні 60 секунд
          (якщо є запити). Краще обох світів: швидкість SSG + свіжість SSR!
        </p>
      </div>

      <div className="features-grid">
        <div className="feature-card">
          <h3>📅 Останнє оновлення</h3>
          <p>{new Date(lastUpdate).toLocaleString('uk-UA')}</p>
          <small style={{ color: '#6b7280', fontSize: '0.875rem' }}>
            Оновиться через 60 сек
          </small>
        </div>
        <div className="feature-card">
          <h3>✅ Активних станцій</h3>
          <p style={{ fontSize: '2rem', fontWeight: 'bold', color: '#10b981' }}>
            {activeStations}
          </p>
        </div>
        <div className="feature-card">
          <h3>📊 Всього станцій</h3>
          <p style={{ fontSize: '2rem', fontWeight: 'bold', color: '#3b82f6' }}>
            {stations.length}
          </p>
        </div>
      </div>

      <div className="code-showcase">
        <h3>📝 Код ISR:</h3>
        <pre>{`// app/modern/stats/page.tsx

export const revalidate = 60; // 👈 ISR кожні 60 сек!

export default async function Page() {
  const stations = getAllStations();
  return <div>{stations.length}</div>;
}`}</pre>
        <p className="code-note">
          ✨ Кеш оновлюється автоматично кожні 60 секунд
        </p>
      </div>

      <p style={{ marginTop: '2rem', textAlign: 'center', color: '#6b7280' }}>
        💡 Оновіть сторінку кілька разів протягом хвилини - час не зміниться (кеш).
        Через 60 сек побачите новий час!
      </p>
    </div>
  );
}