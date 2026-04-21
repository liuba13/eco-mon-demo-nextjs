import Link from 'next/link';
import type { MonitoringStation } from '../../types/monitoring';
import { getTypeLabel } from '../../lib/api';

interface StationCardProps {
  station: MonitoringStation;
  linkPrefix: '/basic' | '/modern'; // Різні префікси для різних роутерів
}

export default function StationCard({ station, linkPrefix }: StationCardProps) {
  return (
    <Link 
      href={`${linkPrefix}/stations/${station.id}`}
      className="station-card"
    >
      <div className={`status-badge status-${station.status}`}>
        {station.status}
      </div>
      <h3>{station.name}</h3>
      <p className="location">📍 {station.location.address}</p>
      <p className="type">Тип: {getTypeLabel(station.type)}</p>
      <p className="sensors">
        Датчики: {station.sensors.join(', ')}
      </p>
      <p className="update">
        Оновлено: {new Date(station.lastUpdate).toLocaleString('uk-UA')}
      </p>
    </Link>
  );
}