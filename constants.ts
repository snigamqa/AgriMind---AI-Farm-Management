import { Field, WeatherData, Alert } from './types';

export const MOCK_FIELDS: Field[] = [
  {
    id: 'f1',
    name: 'North Pasture',
    crop: 'Corn',
    area: 45,
    plantedDate: '2024-04-15',
    soilMoisture: 32,
    phLevel: 6.5,
    coordinates: [{x: 10, y: 10}, {x: 60, y: 10}, {x: 60, y: 50}, {x: 10, y: 50}],
    status: 'Healthy',
    lastRotation: 'Soybeans'
  },
  {
    id: 'f2',
    name: 'River Bank',
    crop: 'Soybeans',
    area: 30,
    plantedDate: '2024-05-02',
    soilMoisture: 45,
    phLevel: 6.8,
    coordinates: [{x: 70, y: 10}, {x: 90, y: 10}, {x: 90, y: 80}, {x: 70, y: 60}],
    status: 'Risk',
    lastRotation: 'Corn'
  },
  {
    id: 'f3',
    name: 'Hillside',
    crop: 'Wheat',
    area: 25,
    plantedDate: '2023-10-20',
    soilMoisture: 28,
    phLevel: 6.2,
    coordinates: [{x: 10, y: 60}, {x: 60, y: 60}, {x: 50, y: 90}, {x: 20, y: 90}],
    status: 'Healthy',
    lastRotation: 'Fallow'
  }
];

export const MOCK_WEATHER: WeatherData = {
  temp: 24,
  condition: 'Partly Cloudy',
  humidity: 65,
  windSpeed: 12,
  forecast: [
    { day: 'Mon', temp: 24, icon: 'cloud' },
    { day: 'Tue', temp: 26, icon: 'sun' },
    { day: 'Wed', temp: 22, icon: 'rain' },
    { day: 'Thu', temp: 23, icon: 'cloud' },
    { day: 'Fri', temp: 25, icon: 'sun' },
  ]
};

export const MOCK_ALERTS: Alert[] = [
  {
    id: 'a1',
    type: 'disease',
    severity: 'medium',
    message: 'Increased risk of White Mold in River Bank due to high humidity.',
    fieldId: 'f2',
    timestamp: '2 hours ago'
  },
  {
    id: 'a2',
    type: 'weather',
    severity: 'high',
    message: 'Heavy thunderstorms expected Wednesday evening.',
    timestamp: '5 hours ago'
  }
];