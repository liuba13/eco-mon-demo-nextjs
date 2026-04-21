export interface MonitoringStation {
  id: string;
  name: string;
  location: {
    lat: number;
    lng: number;
    address: string;
  };
  type: StationType;
  status: StationStatus;
  sensors: string[];
  lastUpdate: Date;
}

export type StationType = 'air' | 'water' | 'soil' | 'radiation' | 'noise';

export type StationStatus = 'active' | 'inactive' | 'maintenance' | 'error';

export interface AirQualityData {
  stationId: string;
  timestamp: Date;
  measurements: {
    pm25: number;
    pm10: number;
    no2: number;
    so2: number;
    co: number;
    o3: number;
  };
  aqi: number;
  level: AQILevel;
}

export type AQILevel = 
  | 'good' 
  | 'moderate' 
  | 'unhealthy_sensitive' 
  | 'unhealthy' 
  | 'very_unhealthy' 
  | 'hazardous';