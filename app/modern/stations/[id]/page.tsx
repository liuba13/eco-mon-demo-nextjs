import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
// import type { MonitoringStation, AirQualityData } from '../../../../types/monitoring';
import { getStationById, generateAirQuality, getTypeLabel, getAQILevelLabel } from '../../../../lib/api';

// Динамічна генерація metadata
export async function generateMetadata(
  { params }: { params: { id: string } }
): Promise<Metadata> {
  const station = getStationById(params.id);
  
  if (!station) {
    return { title: 'Станція не знайдена' };
  }

  return {
    title: `${station.name} (App Router) | Екомоніторинг`,
    description: `Деталі станції ${station.name}`,
  };
}

// Це async Server Component
export default async function ModernStationPage({
  params,
}: {
  params: { id: string };
}) {
  // Завантаження даних прямо в компоненті
  const station = getStationById(params.id);
  
  // Якщо станція не знайдена - показати 404
  if (!station) {
    notFound();
  }
  
  const airQuality = generateAirQuality(station.id);

  return (
    <div className="container">
      <Link href="/modern/stations" className="back-link">
        ← Назад до списку
      </Link>

      <div className="page-header">
        <div>
          <h1>App Router: {station.name}</h1>
          <p className="method-badge modern">Метод: async Server Component + params</p>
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
        <pre>{`// app/modern/stations/[id]/page.tsx

export default async function Page({ params }: { params: { id: string } }) {
  // Дані завантажуються прямо тут!
  const station = getStationById(params.id);
  
  if (!station) {
    notFound(); // Вбудована функція для 404
  }
  
  const airQuality = generateAirQuality(station.id);
  
  return <div>{/* JSX */}</div>;
}`}</pre>
        <p className="code-note">
          ✨ Metadata генерується окремою функцією generateMetadata
        </p>
      </div>
    </div>
  );
}