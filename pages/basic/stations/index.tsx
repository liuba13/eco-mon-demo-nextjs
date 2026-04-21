import { GetServerSideProps } from 'next';
import Head from 'next/head';
import type { MonitoringStation } from '../../../types/monitoring';
import { getAllStations } from '../../../lib/api';
import StationCard from '../../../components/shared/StationCard';

interface Props {
  stations: MonitoringStation[];
}

export default function BasicStationsPage({ stations }: Props) {
  return (
    <>
      <Head>
        <title>Станції (Pages Router) | Екомоніторинг</title>
      </Head>

      <div className="container">
        <div className="page-header">
          <div>
            <h1>📁 Pages Router: Список станцій</h1>
            <p className="method-badge">Метод: getServerSideProps</p>
          </div>
        </div>

        <div className="info-box">
          <h3>ℹ️ Як це працює (Pages Router):</h3>
          <ol>
            <li>Запит надходить на сервер Next.js</li>
            <li>Виконується функція <code>getServerSideProps</code></li>
            <li>Дані завантажуються на сервері</li>
            <li>HTML генерується з даними</li>
            <li>Браузер отримує готову сторінку</li>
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
              linkPrefix="/basic"
            />
          ))}
        </div>

        <div className="code-showcase">
          <h3>📝 Код цієї сторінки:</h3>
          <pre>{`// pages/basic/stations/index.tsx

export const getServerSideProps: GetServerSideProps = async () => {
  const stations = getAllStations();
  
  return {
    props: {
      stations: JSON.parse(JSON.stringify(stations))
    }
  };
};`}</pre>
        </div>
      </div>
    </>
  );
}

// SSR: Виконується на сервері при кожному запиті
export const getServerSideProps: GetServerSideProps = async () => {
  const stations = getAllStations();
  
  return {
    props: {
      stations: JSON.parse(JSON.stringify(stations))
    }
  };
};