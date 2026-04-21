import Link from 'next/link';
import type { MonitoringStation } from '../../../types/monitoring';
import { getAllStations } from '../../../lib/api';
import StationCard from '../../../components/shared/StationCard';

export const metadata = {
  title: 'Станції (App Router) | Екомоніторинг',
};

// Це Server Component - він виконується на сервері!
export default async function ModernStationsPage() {
  // Дані завантажуються ПРЯМО в компоненті
  // Без getServerSideProps!
  const stations = getAllStations();

  return (
    <div className="container">
      <div className="page-header">
        <div>
          <h1>App Router: Список станцій</h1>
          <p className="method-badge modern">Метод: async Server Component</p>
        </div>
      </div>

      <div className="info-box modern">
        <h3>ℹ️ Як це працює (App Router):</h3>
        <ol>
          <li>Компонент виконується НА СЕРВЕРІ</li>
          <li>Він САМ завантажує дані (await fetch)</li>
          <li>Повертає готовий JSX</li>
          <li>Next.js відправляє результат клієнту</li>
          <li>Можливе streaming для великих даних</li>
        </ol>
      </div>

      <p style={{ marginBottom: '1rem' }}>
        Всього станцій: <strong>{stations.length}</strong>
      </p>

      <div className="stations-grid">
        {stations.map((station) => (
          <StationCard 
            key={station.id} 
            station={station}
            linkPrefix="/modern"
          />
        ))}
      </div>

      <div className="code-showcase">
        <h3>📝 Код цієї сторінки:</h3>
        <pre>{`// app/modern/stations/page.tsx

export default async function ModernStationsPage() {
  // Дані завантажуються прямо в компоненті!
  const stations = getAllStations();
  
  return (
    <div>
      {stations.map(s => <StationCard key={s.id} station={s} />)}
    </div>
  );
}`}</pre>
        <p className="code-note">
          ✨ Зверніть увагу: немає окремої функції getServerSideProps!
        </p>
      </div>
    </div>
  );
}