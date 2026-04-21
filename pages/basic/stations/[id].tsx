import { GetServerSideProps } from 'next';
import { useRouter } from 'next/router';
import Head from 'next/head';
import Link from 'next/link';
import type { MonitoringStation, AirQualityData } from '../../../types/monitoring';
import { getStationById, generateAirQuality, getTypeLabel, getAQILevelLabel } from '../../../lib/api';

interface Props {
  station: MonitoringStation;
  airQuality: AirQualityData | null;
}

export default function BasicStationPage({ station, airQuality }: Props) {
  const router = useRouter();

  if (router.isFallback) {
    return <div>Завантаження...</div>;
  }

  return (
    <>
      <Head>
        <title>{station.name} (Pages Router) | Екомоніторинг</title>
      </Head>

      <div className="container">
        <Link href="/basic/stations" className="back-link">
          ← Назад до списку
        </Link>

        <div className="page-header">
          <div>
            <h1>📁 Pages Router: {station.name}</h1>
            <p className="method-badge">Метод: getServerSideProps + динамічний [id]</p>
          </div>
        </div>

        <div className="station-details">
          <div className="station-header">
            <h2>{station.name}</h2>
            <div className={`status-badge status-${station.status}`}>
              {station.status}
            </div>
          </div>

          <div className="info-section">
            <h3>Інформація про станцію</h3>
            <p><strong>Тип:</strong> {getTypeLabel(station.type)}</p>
            <p><strong>Адреса:</strong> {station.location.address}</p>
            <p><strong>Координати:</strong> {station.location.lat.toFixed(4)}, {station.location.lng.toFixed(4)}</p>
            <p><strong>Датчики:</strong> {station.sensors.join(', ')}</p>
          </div>

          {station.type === 'air' && airQuality && (
            <div className="air-quality-section">
              <h3>Якість повітря</h3>
              <div className={`aqi-badge aqi-${airQuality.level}`}>
                AQI: {airQuality.aqi}
                <span className="level">{getAQILevelLabel(airQuality.level)}</span>
              </div>

              <div className="measurements-grid">
                <div className="measurement-card">
                  <h4>PM2.5</h4>
                  <p className="value">{airQuality.measurements.pm25.toFixed(1)} μg/m³</p>
                </div>
                <div className="measurement-card">
                  <h4>PM10</h4>
                  <p className="value">{airQuality.measurements.pm10.toFixed(1)} μg/m³</p>
                </div>
                <div className="measurement-card">
                  <h4>NO₂</h4>
                  <p className="value">{airQuality.measurements.no2.toFixed(1)} ppb</p>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="code-showcase">
          <h3>📝 Код цієї сторінки:</h3>
          <pre>{`// pages/basic/stations/[id].tsx

export const getServerSideProps: GetServerSideProps = async (context) => {
  const { id } = context.params!;
  const station = getStationById(id as string);
  
  if (!station) {
    return { notFound: true };
  }
  
  const airQuality = generateAirQuality(station.id);
  
  return {
    props: {
      station: JSON.parse(JSON.stringify(station)),
      airQuality: airQuality ? JSON.parse(JSON.stringify(airQuality)) : null
    }
  };
};`}</pre>
        </div>
      </div>
    </>
  );
}

export const getServerSideProps: GetServerSideProps = async (context) => {
  const { id } = context.params!; 
  const station = getStationById(id as string); 
  
  if (!station) {
    return { notFound: true };
  }
  
  const airQuality = generateAirQuality(station.id);
  
  return {
    props: {
      station: JSON.parse(JSON.stringify(station)),
      airQuality: airQuality ? JSON.parse(JSON.stringify(airQuality)) : null
    }
  };
};