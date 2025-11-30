export interface Field {
  id: string;
  name: string;
  crop: string;
  area: number; // acres
  plantedDate: string;
  soilMoisture: number; // percentage
  phLevel: number;
  coordinates: { x: number; y: number }[]; // Simplified polygon points for SVG
  status: 'Healthy' | 'Risk' | 'Critical';
  lastRotation: string;
}

export interface WeatherData {
  temp: number;
  condition: string;
  humidity: number;
  windSpeed: number;
  forecast: { day: string; temp: number; icon: string }[];
  // Added hourly data for the chart visualization
  hourly?: { time: string; temp: number }[];
  locationName?: string;
}

export interface Alert {
  id: string;
  type: 'disease' | 'weather' | 'pest';
  severity: 'low' | 'medium' | 'high';
  message: string;
  fieldId?: string;
  timestamp: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  isThinking?: boolean;
}