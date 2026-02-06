import { CloudRain, Wind, Sun, Shield, BarChart3, Radio } from 'lucide-react';

const features = [
    {
        name: 'Real-time BOM Integration',
        description: 'Direct feed from the Bureau of Meteorology for the most accurate local weather conditions available.',
        icon: CloudRain,
    },
    {
        name: 'Hyper-local Wind Forecasts',
        description: 'Precise wind speed and gust predictions at ground level and flight altitude.',
        icon: Wind,
    },
    {
        name: 'Solar Activity Monitoring',
        description: 'Track Kp indices and geomagnetic storms to prevent GNSS signal loss and flyaways.',
        icon: Sun,
    },
    {
        name: 'Automated Suitability Checks',
        description: 'Our engine evaluates forecast data against your specific drone safety thresholds.',
        icon: Shield,
    },
    {
        name: 'Historical Data Analysis',
        description: 'Review past flight conditions to optimize future scheduling and operational efficiency.',
        icon: BarChart3,
    },
    {
        name: 'Radio Interference Alerts',
        description: 'Get notified of potential radio blackouts that could affect your control link.',
        icon: Radio,
    },
];

export function ServicesPage() {
    return (
        <div className="bg-white dark:bg-gray-950 py-24 sm:py-32">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <div className="mx-auto max-w-2xl lg:text-center">
                    <h2 className="text-base font-semibold leading-7 text-emerald-600">Our Expertise</h2>
                    <p className="mt-2 text-3xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-4xl">
                        Weather Intelligence for Drone Operations
                    </p>
                    <p className="mt-6 text-lg leading-8 text-gray-600 dark:text-gray-400">
                        We don't just tell you if it's raining. We provide critical atmospheric data ensuring your drone operations are safe, compliant, and efficient.
                    </p>
                </div>
                <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
                    <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-3">
                        {features.map((feature) => (
                            <div key={feature.name} className="flex flex-col">
                                <dt className="flex items-center gap-x-3 text-base font-semibold leading-7 text-gray-900 dark:text-white">
                                    <feature.icon className="h-5 w-5 flex-none text-emerald-600" aria-hidden="true" />
                                    {feature.name}
                                </dt>
                                <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-gray-600 dark:text-gray-400">
                                    <p className="flex-auto">{feature.description}</p>
                                </dd>
                            </div>
                        ))}
                    </dl>
                </div>
            </div>
        </div>
    );
}
