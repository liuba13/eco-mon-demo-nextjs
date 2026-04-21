import { GetStaticProps } from 'next';
import { getAllStations } from '../../lib/api';


interface Props {
  lastUpdate: string;
  activeStations: number;
  totalMeasurements: number;
}

export default function StatsPage({ lastUpdate, activeStations, totalMeasurements }: Props) {
  return (
    <div className="container">
      <h1>Статистика (ISR)</h1>
      <div className="info-box modern">
        <h3>🔄 Incremental Static Regeneration</h3>
        <p>Ця сторінка:</p>
        <ul>
          <li>Генерується статично під час збірки</li>
          <li>Оновлюється кожні 60 секунд (якщо є запити)</li>
          <li>Користувачі бачать кешовану версію миттєво</li>
        </ul>
      </div>

      <div className="features-grid">
        <div className="feature-card">
          <h3>📅 Останнє оновлення</h3>
          <p>{new Date(lastUpdate).toLocaleString('uk-UA')}</p>
        </div>
        <div className="feature-card">
          <h3>✅ Активних станцій</h3>
          <p style={{ fontSize: '2rem', fontWeight: 'bold' }}>{activeStations}</p>
        </div>
        <div className="feature-card">
          <h3>📊 Всього вимірювань</h3>
          <p style={{ fontSize: '2rem', fontWeight: 'bold' }}>{totalMeasurements}</p>
        </div>
      </div>

      <div className="code-showcase">
        <h3>📝 Код ISR:</h3>
        <pre>{`export const getStaticProps: GetStaticProps = async () => {
  const stations = getAllStations();
  const activeStations = stations.filter(s => s.status === 'active').length;
  
  return {
    props: {
      lastUpdate: new Date().toISOString(),
      activeStations,
      totalMeasurements: activeStations * 1440 // 24 години * 60 хв
    },
    revalidate: 60 // Оновлювати кожні 60 секунд!
  };
};`}</pre>
      </div>
    </div>
  );
}

export const getStaticProps: GetStaticProps = async () => {
  const stations = getAllStations();
  const activeStations = stations.filter(s => s.status === 'active').length;
  
  return {
    props: {
      lastUpdate: new Date().toISOString(),
      activeStations,
      totalMeasurements: activeStations * 1440
    },
    revalidate: 60 // Revalidate every 60 seconds
  };
};