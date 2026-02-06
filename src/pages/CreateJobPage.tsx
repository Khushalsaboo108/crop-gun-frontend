import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Upload, CloudSun, Save } from 'lucide-react';
import { JobService } from '../services/jobService';

export function CreateJobPage() {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        title: '',
        location: '',
        date: '',
        notes: '',
        // Default thresholds
        maxWindSpeed: 20,
        maxTemperature: 35,
        minVisibility: 5,
        allowRain: false
    });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        try {
            await JobService.createJob({
                title: formData.title,
                location: formData.location,
                date: new Date(formData.date).toISOString(),
                status: 'Suitable', // Default assumption, would be calculated
                notes: formData.notes,
                thresholds: {
                    maxWindSpeed: formData.maxWindSpeed,
                    maxTemperature: formData.maxTemperature,
                    minVisibility: formData.minVisibility,
                    allowRain: formData.allowRain
                },
                attachments: [] // Mock
            });
            navigate('/jobs');
        } catch (error) {
            console.error('Failed to create job', error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-4xl mx-auto space-y-6">
            <div className="flex items-center gap-4">
                <button
                    onClick={() => navigate('/jobs')}
                    className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                >
                    <ArrowLeft className="h-5 w-5 text-gray-500" />
                </button>
                <div>
                    <h1 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">Create New Job</h1>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Set job details and operational safety thresholds.</p>
                </div>
            </div>

            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Main Details */}
                <div className="md:col-span-2 space-y-6">
                    <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900 space-y-4">
                        <h3 className="text-lg font-medium text-gray-900 dark:text-white border-b border-gray-100 dark:border-gray-800 pb-2">Job Details</h3>

                        <div className="grid gap-4">
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Job Title</label>
                                <input
                                    required
                                    type="text"
                                    className="w-full rounded-lg border border-gray-200 bg-transparent px-3 py-2 text-sm placeholder:text-gray-400 focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500/20 dark:border-gray-800 dark:text-gray-200"
                                    placeholder="e.g. Field D Spraying"
                                    value={formData.title}
                                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                />
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Location</label>
                                    <input
                                        required
                                        type="text"
                                        className="w-full rounded-lg border border-gray-200 bg-transparent px-3 py-2 text-sm placeholder:text-gray-400 focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500/20 dark:border-gray-800 dark:text-gray-200"
                                        placeholder="e.g. North Farm"
                                        value={formData.location}
                                        onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Date & Time</label>
                                    <input
                                        required
                                        type="datetime-local"
                                        className="w-full rounded-lg border border-gray-200 bg-transparent px-3 py-2 text-sm placeholder:text-gray-400 focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500/20 dark:border-gray-800 dark:text-gray-200"
                                        value={formData.date}
                                        onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Operational Notes</label>
                                <textarea
                                    className="h-24 w-full rounded-lg border border-gray-200 bg-transparent px-3 py-2 text-sm placeholder:text-gray-400 focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500/20 dark:border-gray-800 dark:text-gray-200 resize-none"
                                    placeholder="Internal notes, flight path details..."
                                    value={formData.notes}
                                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                                />
                            </div>
                        </div>
                    </div>

                    <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900 space-y-4">
                        <h3 className="text-lg font-medium text-gray-900 dark:text-white border-b border-gray-100 dark:border-gray-800 pb-2 flex items-center gap-2">
                            <Upload className="h-4 w-4" /> Attributes & Attachments
                        </h3>
                        <div className="flex items-center justify-center rounded-lg border-2 border-dashed border-gray-200 px-6 py-8 dark:border-gray-800">
                            <div className="text-center">
                                <div className="flex justify-center text-sm font-medium text-gray-900 dark:text-gray-200">
                                    <label className="relative cursor-pointer rounded-md bg-transparent font-semibold text-emerald-600 focus-within:outline-none hover:text-emerald-500">
                                        <span>Upload files</span>
                                        <input type="file" className="sr-only" multiple />
                                    </label>
                                    <p className="pl-1">or drag and drop</p>
                                </div>
                                <p className="text-xs text-gray-500 mt-1">PDF, DOC, PNG, JPG up to 10MB</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Sidebar - Thresholds */}
                <div className="space-y-6">
                    <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900 space-y-4">
                        <h3 className="text-lg font-medium text-gray-900 dark:text-white border-b border-gray-100 dark:border-gray-800 pb-2 flex items-center gap-2">
                            <CloudSun className="h-4 w-4" /> Safety Thresholds
                        </h3>
                        <p className="text-xs text-gray-500">
                            Define the conditions under which this operation is considered safe.
                        </p>

                        <div className="space-y-4">
                            <div className="space-y-2">
                                <div className="flex justify-between items-center">
                                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Max Wind Speed</label>
                                    <span className="text-xs font-mono bg-gray-100 dark:bg-gray-800 px-2 py-0.5 rounded text-gray-600 dark:text-gray-400">{formData.maxWindSpeed} km/h</span>
                                </div>
                                <input
                                    type="range" min="0" max="50"
                                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-700 accent-emerald-500"
                                    value={formData.maxWindSpeed}
                                    onChange={(e) => setFormData({ ...formData, maxWindSpeed: parseInt(e.target.value) })}
                                />
                            </div>

                            <div className="space-y-2">
                                <div className="flex justify-between items-center">
                                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Max Temperature</label>
                                    <span className="text-xs font-mono bg-gray-100 dark:bg-gray-800 px-2 py-0.5 rounded text-gray-600 dark:text-gray-400">{formData.maxTemperature}°C</span>
                                </div>
                                <input
                                    type="range" min="0" max="50"
                                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-700 accent-emerald-500"
                                    value={formData.maxTemperature}
                                    onChange={(e) => setFormData({ ...formData, maxTemperature: parseInt(e.target.value) })}
                                />
                            </div>

                            <div className="space-y-2">
                                <div className="flex justify-between items-center">
                                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Min Visibility</label>
                                    <span className="text-xs font-mono bg-gray-100 dark:bg-gray-800 px-2 py-0.5 rounded text-gray-600 dark:text-gray-400">{formData.minVisibility} km</span>
                                </div>
                                <input
                                    type="range" min="0" max="20"
                                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-700 accent-emerald-500"
                                    value={formData.minVisibility}
                                    onChange={(e) => setFormData({ ...formData, minVisibility: parseInt(e.target.value) })}
                                />
                            </div>

                            <div className="flex items-center justify-between py-2">
                                <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Allow Light Rain?</label>
                                <input
                                    type="checkbox"
                                    className="h-4 w-4 rounded border-gray-300 text-emerald-600 focus:ring-emerald-500 dark:border-gray-600 dark:bg-gray-700"
                                    checked={formData.allowRain}
                                    onChange={(e) => setFormData({ ...formData, allowRain: e.target.checked })}
                                />
                            </div>
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full flex items-center justify-center gap-2 rounded-lg bg-emerald-600 px-4 py-3 text-sm font-semibold text-white shadow-sm hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                    >
                        <Save className="h-4 w-4" />
                        {loading ? 'Saving...' : 'Save Job'}
                    </button>
                </div>
            </form>
        </div>
    );
}
