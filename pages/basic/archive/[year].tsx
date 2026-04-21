import { GetStaticProps, GetStaticPaths } from 'next';
import type { MonitoringStation } from '../../../types/monitoring';
import { getAllStations } from '../../../lib/api';
import StationCard from '../../../components/shared/StationCard';

interface Props {
  year: string;
  stations: MonitoringStation[];
}

export default function ArchivePage({ year, stations }: Props) {
  return (
    <div className="container">
      <h1>Архів {year} року (SSG + Dynamic Routes)</h1>
      
      <div className="info-box">
        <h3>🎯 getStaticPaths + getStaticProps</h3>
        <p>Ця сторінка демонструє:</p>
        <ul>
          <li>Попередню генерацію всіх можливих роутів</li>
          <li>Статичні дані для кожного року</li>
          <li>Fallback стратегії</li>
        </ul>
      </div>

      <p>Станцій у {year} році: <strong>{stations.length}</strong></p>
      
      <div className="stations-grid">
        {stations.map(station => (
          <StationCard key={station.id} station={station} linkPrefix="/basic" />
        ))}
      </div>
    </div>
  );
}

export const getStaticPaths: GetStaticPaths = async () => {
  const years = ['2024', '2025', '2026'];
  
  return {
    paths: years.map(year => ({ params: { year } })),
    fallback: false // або 'blocking' для динамічної генерації
  };
};

export const getStaticProps: GetStaticProps = async ({ params }) => {
  const stations = getAllStations();
  
  return {
    props: {
      year: params!.year,
      stations: JSON.parse(JSON.stringify(stations))
    }
  };
};