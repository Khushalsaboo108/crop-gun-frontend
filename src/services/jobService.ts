import type { Job } from '../types';

const MOCK_JOBS: Job[] = [
    {
        id: '1',
        title: 'Field A - Spraying',
        location: 'North Farm, Section 4',
        date: '2026-02-10T09:00:00Z',
        status: 'Suitable',
        notes: 'Focus on the eastern edge. Watch for power lines.',
        thresholds: {
            maxWindSpeed: 15,
            maxTemperature: 30,
            minVisibility: 5,
            allowRain: false
        },
        attachments: ['field_map.pdf', 'contract.docx']
    },
    {
        id: '2',
        title: 'Orchard Survey',
        location: 'Valley Orchard',
        date: '2026-02-11T14:00:00Z',
        status: 'At Risk',
        notes: 'Check specific tree rows for pest damage.',
        thresholds: {
            maxWindSpeed: 10,
            maxTemperature: 28,
            minVisibility: 8,
            allowRain: false
        },
        attachments: ['survey_requirements.txt']
    },
    {
        id: '3',
        title: 'Vineyard Inspection',
        location: 'Hilltop Vineyard',
        date: '2026-02-12T10:00:00Z',
        status: 'Unsuitable',
        notes: 'High wind warning in the forecast.',
        thresholds: {
            maxWindSpeed: 12,
            maxTemperature: 32,
            minVisibility: 5,
            allowRain: false
        },
        attachments: []
    }
];

export const JobService = {
    getJobs: async (): Promise<Job[]> => {
        // Simulate API delay
        return new Promise((resolve) => {
            setTimeout(() => resolve(MOCK_JOBS), 500);
        });
    },

    getJobById: async (id: string): Promise<Job | undefined> => {
        return new Promise((resolve) => {
            setTimeout(() => resolve(MOCK_JOBS.find(j => j.id === id)), 300);
        });
    },

    createJob: async (job: Omit<Job, 'id'>): Promise<Job> => {
        return new Promise((resolve) => {
            const newJob = { ...job, id: Math.random().toString(36).substr(2, 9) };
            MOCK_JOBS.push(newJob);
            setTimeout(() => resolve(newJob), 500);
        });
    }
};
