import type { MonitoringStation, AirQualityData } from '../types/monitoring';

// Симуляція бази даних
export const mockStations: MonitoringStation[] = [
  {
    id: 'kyiv-1',
    name: 'Київ Центр',
    location: { lat: 50.4501, lng: 30.5234, address: 'Київ, вул. Хрещатик, 22' },
    type: 'air',
    status: 'active',
    sensors: ['pm25', 'pm10', 'no2', 'o3'],
    lastUpdate: new Date()
  },
  {
    id: 'lviv-1',
    name: 'Львів Захід',
    location: { lat: 49.8397, lng: 24.0297, address: 'Львів, пр. Свободи, 10' },
    type: 'air',
    status: 'active',
    sensors: ['pm25', 'no2', 'so2'],
    lastUpdate: new Date()
  },
  {
    id: 'odesa-1',
    name: 'Одеса Порт',
    location: { lat: 46.4825, lng: 30.7233, address: 'Одеса, Приморський бульвар' },
    type: 'water',
    status: 'maintenance',
    sensors: ['ph', 'oxygen', 'temperature'],
    lastUpdate: new Date()
  },
  {
    id: 'dnipro-1',
    name: 'Дніпро Промисловий',
    location: { lat: 48.4647, lng: 35.0462, address: 'Дніпро, пр. Пушкіна' },
    type: 'air',
    status: 'active',
    sensors: ['pm25', 'pm10', 'co', 'no2'],
    lastUpdate: new Date()
  }
];

// Отримати всі станції
export function getAllStations(): MonitoringStation[] {
  return mockStations;
}

// Отримати станцію за ID
export function getStationById(id: string): MonitoringStation | null {
  return mockStations.find(s => s.id === id) || null;
}

// Генерувати дані про якість повітря
export function generateAirQuality(stationId: string): AirQualityData | null {
  const station = getStationById(stationId);
  
  if (!station || station.type !== 'air') {
    return null;
  }

  return {
    stationId: station.id,
    timestamp: new Date(),
    measurements: {
      pm25: Math.random() * 50 + 10,
      pm10: Math.random() * 100 + 20,
      no2: Math.random() * 80 + 10,
      so2: Math.random() * 40 + 5,
      co: Math.random() * 2 + 0.5,
      o3: Math.random() * 120 + 30
    },
    aqi: Math.floor(Math.random() * 150 + 20),
    level: 'moderate'
  };
}

// Допоміжні функції
export function getTypeLabel(type: string): string {
  const labels: Record<string, string> = {
    air: 'Повітря',
    water: 'Вода',
    soil: 'Ґрунт',
    radiation: 'Радіація',
    noise: 'Шум'
  };
  return labels[type] || type;
}

export function getStatusLabel(status: string): string {
  const labels: Record<string, string> = {
    active: 'Активна',
    inactive: 'Неактивна',
    maintenance: 'Обслуговування',
    error: 'Помилка'
  };
  return labels[status] || status;
}

export function getAQILevelLabel(level: string): string {
  const labels: Record<string, string> = {
    good: 'Добра',
    moderate: 'Помірна',
    unhealthy_sensitive: 'Шкідливо для чутливих',
    unhealthy: 'Шкідливо',
    very_unhealthy: 'Дуже шкідливо',
    hazardous: 'Небезпечно'
  };
  return labels[level] || level;
}