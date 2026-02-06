import { Lock, Calendar } from 'lucide-react';
// import { Link } from 'react-router-dom';

export function ComingSoonPage() {
    // Set dark mode as default
    if (typeof document !== 'undefined') {
        document.documentElement.classList.add('dark');
    }

    return (
        <div className="dark min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-emerald-950/20 flex items-center justify-center px-4">
            <div className="max-w-2xl w-full text-center my-15 ">
                {/* Logo */}
                <div className="flex items-center justify-center gap-3 mb-8">
                    <div className="h-16 w-16 rounded-2xl bg-gradient-to-tr from-emerald-500 to-teal-500 flex items-center justify-center text-white shadow-lg">
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="h-8 w-8"
                        >
                            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                        </svg>
                    </div>
                    <span className="font-bold text-3xl tracking-tight text-gray-900 dark:text-white">CropGun</span>
                </div>

                {/* Lock Icon */}
                <div className="mb-8">
                    <div className="inline-flex h-20 w-20 items-center justify-center rounded-full bg-emerald-100 dark:bg-emerald-900/30">
                        <Lock className="h-10 w-10 text-emerald-600 dark:text-emerald-400" />
                    </div>
                </div>

                {/* Heading */}
                <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight text-gray-900 dark:text-white mb-6">
                    Coming Soon
                </h1>

                <p className="text-xl text-gray-600 dark:text-gray-300 mb-12 leading-relaxed max-w-xl mx-auto">
                    We're working hard to bring you the best drone operations management platform.
                    The admin dashboard will be available soon!
                </p>

                {/* Features Preview */}
                <div className="grid md:grid-cols-3 gap-6 mb-12">
                    <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm p-6 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-sm">
                        <Calendar className="h-8 w-8 text-emerald-600 dark:text-emerald-400 mx-auto mb-3" />
                        <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Job Scheduling</h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400">Plan and manage your drone operations</p>
                    </div>

                    <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm p-6 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-sm">
                        <svg className="h-8 w-8 text-emerald-600 dark:text-emerald-400 mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
                        </svg>
                        <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Weather Intelligence</h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400">Real-time BOM data integration</p>
                    </div>

                    <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm p-6 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-sm">
                        <svg className="h-8 w-8 text-emerald-600 dark:text-emerald-400 mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                        </svg>
                        <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Safety Checks</h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400">Automated flight clearance</p>
                    </div>
                </div>

                {/* CTA Buttons */}
                {/* <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                    <Link
                        to="/"
                        className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-emerald-600 text-white font-semibold hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-500/30"
                    >
                        Back to Home
                    </Link>
                    <Link
                        to="/contact"
                        className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-white text-gray-900 border border-gray-200 font-semibold hover:bg-gray-50 transition-all dark:bg-gray-800 dark:text-white dark:border-gray-700 dark:hover:bg-gray-700 flex items-center justify-center gap-2"
                    >
                        <Mail className="h-4 w-4" />
                        Contact Us
                    </Link>
                </div> */}

                {/* Newsletter Signup (Optional) */}
                <div className="mt-16 pt-8 border-t border-gray-200 dark:border-gray-800">
                    <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
                        Want to be notified when we launch?
                    </p>
                    <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                        <input
                            type="email"
                            placeholder="Enter your email"
                            className="flex-1 px-4 py-3 rounded-full border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                        />
                        <button className="px-6 py-3 rounded-full bg-gray-900 text-white font-medium hover:bg-gray-800 transition-colors dark:bg-white dark:text-gray-900 dark:hover:bg-gray-100">
                            Notify Me
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
