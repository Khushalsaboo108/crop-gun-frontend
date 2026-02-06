import { useEffect, useState } from 'react';
import { Wind, CloudSun, AlertTriangle, CheckCircle, Droplets, Sun } from 'lucide-react';
import type { WeatherData } from '../types';
import { WeatherService } from '../services/weatherService';
import { cn } from '../lib/utils'; // Assumed exist

export function Dashboard() {
    const [currentWeather, setCurrentWeather] = useState<WeatherData | null>(null);
    const [forecast48h, setForecast48h] = useState<WeatherData | null>(null);

    useEffect(() => {
        const fetchData = async () => {
            const current = await WeatherService.getForecast('Local', 0);
            const next48 = await WeatherService.getForecast('Local', 48);
            setCurrentWeather(current);
            setForecast48h(next48);
        };
        fetchData();
    }, []);

    return (
        <div className="space-y-6">
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                {/* Weather Summary Card */}
                <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
                    <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400 flex items-center gap-2">
                        <CloudSun className="h-4 w-4" /> Current Weather
                    </h3>
                    {currentWeather ? (
                        <>
                            <div className="mt-2 flex items-baseline gap-2">
                                <span className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white">{currentWeather.temp}°C</span>
                                <span className="text-sm text-gray-500">{currentWeather.condition}</span>
                            </div>
                            <div className="mt-4 flex items-center justify-between text-xs text-gray-500">
                                <span className="flex items-center gap-1"><Wind className="h-3 w-3" /> {currentWeather.windSpeed} km/h {currentWeather.windDirection}</span>
                                <span className="flex items-center gap-1"><Droplets className="h-3 w-3" /> {currentWeather.humidity}%</span>
                            </div>
                        </>
                    ) : (
                        <div className="mt-4 h-12 w-full animate-pulse rounded bg-gray-100 dark:bg-gray-800" />
                    )}
                </div>

                {/* Solar Summary Card */}
                <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
                    <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400 flex items-center gap-2">
                        <Sun className="h-4 w-4" /> Solar Activity
                    </h3>
                    {currentWeather ? (
                        <>
                            <div className="mt-2 flex items-baseline gap-2">
                                <span className={cn("text-3xl font-bold tracking-tight", currentWeather.solarIndex < 4 ? "text-emerald-600" : "text-amber-500")}>
                                    {currentWeather.solarIndex < 4 ? "Low" : "Moderate"}
                                </span>
                                <span className="text-sm text-gray-500">Kp Index: {currentWeather.solarIndex}</span>
                            </div>
                            <div className="mt-4 text-xs text-gray-500">Interference: {currentWeather.solarInterference}</div>
                        </>
                    ) : (
                        <div className="mt-4 h-12 w-full animate-pulse rounded bg-gray-100 dark:bg-gray-800" />
                    )}
                </div>

                {/* Forecast Evaluation Card */}
                <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
                    <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400 flex items-center gap-2">
                        <CheckCircle className="h-4 w-4" /> 48h Outlook
                    </h3>
                    {forecast48h ? (
                        <>
                            <div className="mt-2 flex items-baseline gap-2">
                                <span className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">Suitable</span>
                            </div>
                            <div className="mt-4 text-xs text-emerald-600 flex items-center gap-1">
                                <CheckCircle className="h-3 w-3" /> Conditions favorable
                            </div>
                        </>
                    ) : (
                        <div className="mt-4 h-12 w-full animate-pulse rounded bg-gray-100 dark:bg-gray-800" />
                    )}
                </div>

                {/* Pending Actions Card */}
                <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
                    <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400 flex items-center gap-2">
                        <AlertTriangle className="h-4 w-4" /> Attention Needed
                    </h3>
                    <div className="mt-2 flex items-baseline gap-2">
                        <span className="text-3xl font-bold tracking-tight text-amber-500">2</span>
                    </div>
                    <div className="mt-4 text-xs text-gray-500">Jobs at risk due to wind</div>
                </div>
            </div>

            <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
                <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Recent Activity</h2>
                <div className="mt-4 space-y-4">
                    {/* Mock activity list */}
                    {[1, 2, 3].map((i) => (
                        <div key={i} className="flex items-center gap-4 py-2 border-b border-gray-100 dark:border-gray-800 last:border-0">
                            <div className="h-8 w-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-xs font-bold dark:bg-blue-900/30 dark:text-blue-400">
                                JS
                            </div>
                            <div>
                                <p className="text-sm font-medium text-gray-900 dark:text-white">Job scheduled for inspection</p>
                                <p className="text-xs text-gray-500">2 hours ago</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
