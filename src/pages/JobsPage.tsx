import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { Plus, Filter, MapPin, Calendar as CalendarIcon, FileText } from 'lucide-react';
import type { Job, JobStatus } from '../types';
import { JobService } from '../services/jobService';
import { cn } from '../lib/utils';
import { format } from 'date-fns';

export function JobsPage() {
    const [jobs, setJobs] = useState<Job[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchJobs = async () => {
            try {
                const data = await JobService.getJobs();
                setJobs(data);
            } finally {
                setLoading(false);
            }
        };
        fetchJobs();
    }, []);

    const getStatusColor = (status: JobStatus) => {
        switch (status) {
            case 'Suitable': return 'text-emerald-700 bg-emerald-50 border-emerald-200 dark:bg-emerald-950/30 dark:text-emerald-400 dark:border-emerald-800';
            case 'At Risk': return 'text-amber-700 bg-amber-50 border-amber-200 dark:bg-amber-950/30 dark:text-amber-400 dark:border-amber-800';
            case 'Unsuitable': return 'text-red-700 bg-red-50 border-red-200 dark:bg-red-950/30 dark:text-red-400 dark:border-red-800';
            default: return 'text-gray-700 bg-gray-50 border-gray-200';
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">Jobs</h1>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Manage your drone operations and check suitability.</p>
                </div>
                <Link to="/jobs/new" className="inline-flex items-center justify-center rounded-lg bg-emerald-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2 dark:focus:ring-offset-gray-900 transition-colors">
                    <Plus className="-ml-1 mr-2 h-4 w-4" />
                    New Job
                </Link>
            </div>

            <div className="rounded-xl border border-gray-200 bg-white shadow-sm dark:border-gray-800 dark:bg-gray-900 overflow-hidden">
                <div className="flex items-center gap-2 border-b border-gray-200 px-6 py-4 dark:border-gray-800">
                    <Filter className="h-4 w-4 text-gray-500" />
                    <span className="text-sm font-medium text-gray-500">Filter (Coming Soon)</span>
                </div>

                {loading ? (
                    <div className="p-12 text-center text-gray-500">Loading jobs...</div>
                ) : (
                    <div className="divide-y divide-gray-200 dark:divide-gray-800">
                        {jobs.map((job) => (
                            <div key={job.id} className="flex flex-col sm:flex-row sm:items-center justify-between p-6 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors group cursor-pointer">
                                <div className="space-y-1">
                                    <div className="flex items-center gap-3">
                                        <h3 className="text-base font-semibold text-gray-900 dark:text-white group-hover:text-emerald-600 transition-colors">{job.title}</h3>
                                        <span className={cn("inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium transition-colors", getStatusColor(job.status))}>
                                            {job.status}
                                        </span>
                                    </div>
                                    <div className="flex items-center gap-4 text-sm text-gray-500 dark:text-gray-400">
                                        <div className="flex items-center gap-1">
                                            <MapPin className="h-3.5 w-3.5" />
                                            {job.location}
                                        </div>
                                        <div className="flex items-center gap-1">
                                            <CalendarIcon className="h-3.5 w-3.5" />
                                            {format(new Date(job.date), 'MMM d, yyyy h:mm a')}
                                        </div>
                                    </div>
                                </div>

                                <div className="mt-4 sm:mt-0 flex items-center gap-6">
                                    {job.attachments.length > 0 && (
                                        <div className="flex items-center gap-1 text-sm text-gray-400">
                                            <FileText className="h-4 w-4" />
                                            <span>{job.attachments.length}</span>
                                        </div>
                                    )}

                                    <div className="text-right">
                                        <span className="text-xs font-medium text-gray-500 uppercase tracking-wider">Forecast</span>
                                        <div className="mt-1 flex items-center gap-2">
                                            <span className={cn("h-2 w-2 rounded-full", job.status === 'Suitable' ? "bg-emerald-500" : job.status === 'At Risk' ? "bg-amber-500" : "bg-red-500")}></span>
                                            <span className="text-sm font-medium text-gray-900 dark:text-white">{job.status === 'Suitable' ? 'Go' : 'No Go'}</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
