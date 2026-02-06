import { ChevronLeft, ChevronRight } from 'lucide-react';

export function SchedulePage() {
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const dates = Array.from({ length: 35 }, (_, i) => i + 1); // Mock calendar days

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">Schedule</h1>
                    <p className="text-sm text-gray-500 dark:text-gray-400">View upcoming jobs and weather windows.</p>
                </div>
                <div className="flex items-center gap-2 rounded-lg border border-gray-200 bg-white p-1 dark:border-gray-800 dark:bg-gray-900">
                    <button className="rounded p-1 hover:bg-gray-100 dark:hover:bg-gray-800"><ChevronLeft className="h-4 w-4" /></button>
                    <span className="text-sm font-medium w-32 text-center">February 2026</span>
                    <button className="rounded p-1 hover:bg-gray-100 dark:hover:bg-gray-800"><ChevronRight className="h-4 w-4" /></button>
                </div>
            </div>

            <div className="rounded-xl border border-gray-200 bg-white shadow-sm dark:border-gray-800 dark:bg-gray-900 overflow-hidden">
                <div className="grid grid-cols-7 border-b border-gray-200 bg-gray-50 dark:border-gray-800 dark:bg-gray-900/50">
                    {days.map(day => (
                        <div key={day} className="py-2 text-center text-xs font-semibold uppercase text-gray-500 dark:text-gray-400">
                            {day}
                        </div>
                    ))}
                </div>
                <div className="grid grid-cols-7 divide-x divide-gray-200 dark:divide-gray-800">
                    {dates.map((date, i) => (
                        <div key={i} className="min-h-[120px] bg-white p-2 dark:bg-gray-900">
                            <span className="text-sm text-gray-500">{date <= 28 ? date : ''}</span>
                            {date === 10 && (
                                <div className="mt-1 rounded bg-emerald-100 px-2 py-1 text-xs font-medium text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400 truncate">
                                    Field A - Spraying
                                </div>
                            )}
                            {date === 11 && (
                                <div className="mt-1 rounded bg-amber-100 px-2 py-1 text-xs font-medium text-amber-700 dark:bg-amber-900/30 dark:text-amber-400 truncate">
                                    Orchard Survey
                                </div>
                            )}
                            {date === 12 && (
                                <div className="mt-1 rounded bg-red-100 px-2 py-1 text-xs font-medium text-red-700 dark:bg-red-900/30 dark:text-red-400 truncate">
                                    Vineyard Inspect...
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
