export type JobStatus = 'Suitable' | 'At Risk' | 'Unsuitable';

export interface WeatherThresholds {
    maxWindSpeed: number; // km/h
    maxTemperature: number; // Celsius
    minVisibility: number; // km
    allowRain: boolean;
}

export interface Job {
    id: string;
    title: string;
    location: string;
    date: string; // ISO date string
    status: JobStatus;
    notes: string;
    thresholds: WeatherThresholds;
    attachments: string[]; // Mock file names/URLs
}

export interface WeatherData {
    temp: number;
    windSpeed: number;
    windDirection: string;
    condition: string;
    humidity: number;
    visibility: number;
    solarIndex: number; // Kp index
    solarInterference: 'Low' | 'Moderate' | 'High';
}
