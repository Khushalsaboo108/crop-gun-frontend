import type { WeatherData, WeatherThresholds, JobStatus } from '../types';

// Mock data generator
const generateRandomWeather = (): WeatherData => {
    return {
        temp: Math.floor(Math.random() * (35 - 10) + 10),
        windSpeed: Math.floor(Math.random() * 30),
        windDirection: ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'][Math.floor(Math.random() * 8)],
        condition: ['Sunny', 'Cloudy', 'Partly Cloudy', 'Light Rain'][Math.floor(Math.random() * 4)],
        humidity: Math.floor(Math.random() * (90 - 30) + 30),
        visibility: Math.floor(Math.random() * (20 - 2) + 2),
        solarIndex: Math.floor(Math.random() * 8), // Kp index 0-9
        solarInterference: ['Low', 'Low', 'Moderate', 'High'][Math.floor(Math.random() * 4)] as any,
    };
};

export const WeatherService = {
    getForecast: async (_location: string, _hoursAhead: number): Promise<WeatherData> => {
        // Simulate API call
        return new Promise((resolve) => {
            setTimeout(() => {
                resolve(generateRandomWeather());
            }, 300);
        });
    },

    evaluateJobSuitability: (weather: WeatherData, thresholds: WeatherThresholds): JobStatus => {
        if (
            weather.windSpeed > thresholds.maxWindSpeed ||
            weather.temp > thresholds.maxTemperature ||
            weather.visibility < thresholds.minVisibility ||
            (!thresholds.allowRain && weather.condition.includes('Rain'))
        ) {
            return 'Unsuitable';
        }

        // "At Risk" logic (e.g., within 10% of threshold or high solar activity)
        if (
            weather.windSpeed > thresholds.maxWindSpeed * 0.9 ||
            weather.solarIndex >= 5
        ) {
            return 'At Risk';
        }

        return 'Suitable';
    }
};
