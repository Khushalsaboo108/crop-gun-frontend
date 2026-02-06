import { Check } from 'lucide-react';
import { Link } from 'react-router-dom';

const products = [
    {
        name: 'CropGun Pilot',
        description: 'The essential mobile app for drone operators.',
        price: '$29',
        period: '/month',
        features: ['BOM Weather Integration', 'Basic Solar Monitoring', 'Job Logging', 'PDF Reports'],
        cta: 'Start Free Trial',
        popular: false
    },
    {
        name: 'CropGun Pro',
        description: 'Advanced fleet management and automated safety checks.',
        price: '$79',
        period: '/month',
        features: ['Everything in Pilot', 'Advanced Solar Interference', 'Automated Suitability Checks', 'Team Management', 'Outlook Calendar Sync'],
        cta: 'Get Started',
        popular: true
    },
    {
        name: 'CropGun Enterprise',
        description: 'Custom solutions for large-scale agricultural operations.',
        price: 'Custom',
        period: '',
        features: ['Unlimited Users', 'Custom API Integration', 'Dedicated Support', 'On-Premise Deployment'],
        cta: 'Contact Sales',
        popular: false
    }
];

export function ProductsPage() {
    return (
        <div className="bg-white dark:bg-gray-950 py-24 sm:py-32">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <div className="mx-auto max-w-4xl text-center">
                    <h2 className="text-base font-semibold leading-7 text-emerald-600">Pricing</h2>
                    <p className="mt-2 text-4xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-5xl">
                        Choose the right plan for your fleet
                    </p>
                </div>
                <p className="mx-auto mt-6 max-w-2xl text-center text-lg leading-8 text-gray-600 dark:text-gray-300">
                    Whether you're a solo contractor or managing a nationwide operation, we have a plan that fits your needs.
                </p>

                <div className="isolate mx-auto mt-16 grid max-w-md grid-cols-1 gap-y-8 sm:mt-20 lg:mx-0 lg:max-w-none lg:grid-cols-3">
                    {products.map((product) => (
                        <div
                            key={product.name}
                            className={`flex flex-col justify-between rounded-3xl bg-white dark:bg-gray-900 p-8 ring-1 xl:p-10 ${product.popular
                                ? 'ring-2 ring-emerald-600 shadow-xl scale-105 z-10'
                                : 'ring-gray-200 dark:ring-gray-700'
                                }`}
                        >
                            <div>
                                <div className="flex items-center justify-between gap-x-4">
                                    <h3
                                        id={product.name}
                                        className={`text-lg font-semibold leading-8 ${product.popular ? 'text-emerald-600' : 'text-gray-900 dark:text-white'}`}
                                    >
                                        {product.name}
                                    </h3>
                                    {product.popular ? (
                                        <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold leading-5 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400">
                                            Most popular
                                        </span>
                                    ) : null}
                                </div>
                                <p className="mt-4 text-sm leading-6 text-gray-600 dark:text-gray-300">{product.description}</p>
                                <p className="mt-6 flex items-baseline gap-x-1">
                                    <span className="text-4xl font-bold tracking-tight text-gray-900 dark:text-white">{product.price}</span>
                                    <span className="text-sm font-semibold leading-6 text-gray-600 dark:text-gray-400">{product.period}</span>
                                </p>
                                <ul role="list" className="mt-8 space-y-3 text-sm leading-6 text-gray-600 dark:text-gray-300">
                                    {product.features.map((feature) => (
                                        <li key={feature} className="flex gap-x-3">
                                            <Check className="h-6 w-5 flex-none text-emerald-600" aria-hidden="true" />
                                            {feature}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                            <Link
                                to="/register"
                                className={`mt-8 block rounded-md px-3 py-2 text-center text-sm font-semibold leading-6 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 transition-colors ${product.popular
                                    ? 'bg-emerald-600 text-white shadow-sm hover:bg-emerald-500 focus-visible:outline-emerald-600'
                                    : 'bg-emerald-50 text-emerald-600 hover:bg-emerald-100 dark:bg-emerald-900/20 dark:text-emerald-400 dark:hover:bg-emerald-900/40'
                                    }`}
                            >
                                {product.cta}
                            </Link>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
