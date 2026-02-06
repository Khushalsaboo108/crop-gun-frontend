import { ArrowRight, ShieldCheck, Sun, Wind, Smartphone, CheckCircle2, CloudRain, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';

export function LandingPage() {
    return (
        <div className="overflow-hidden">
            {/* Hero Section */}
            <section className="relative pt-20 pb-32 overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-emerald-100/40 via-transparent to-transparent dark:from-emerald-900/20"></div>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="text-center max-w-3xl mx-auto">
                        <div className="inline-flex items-center rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-sm font-medium text-emerald-800 mb-8 dark:bg-emerald-900/30 dark:border-emerald-800 dark:text-emerald-300">
                            🚀 Now Live with BOM Solar Integration
                        </div>
                        <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight text-gray-900 dark:text-white mb-6">
                            Precision Drone Ops <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-teal-500">Powered by Intelligence</span>
                        </h1>
                        <p className="text-xl text-gray-600 dark:text-gray-300 mb-10 leading-relaxed">
                            Managing agricultural drone fleets efficiently. Integrated weather forecasts, solar activity monitoring, and automated suitability checks.
                        </p>
                        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                            <Link to="/products" className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-emerald-600 text-white font-semibold hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-500/30 flex items-center justify-center gap-2">
                                View Products <ArrowRight className="h-4 w-4" />
                            </Link>
                            <Link to="/contact" className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-white text-gray-900 border border-gray-200 font-semibold hover:bg-gray-50 transition-all dark:bg-gray-800 dark:text-white dark:border-gray-700 dark:hover:bg-gray-700">
                                Contact Sales
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Dashboard Preview */}
            <section className="py-16 bg-white dark:bg-gray-950">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-gray-200 dark:border-gray-800">
                        <img
                            src="/Users/khushalsaboo108/.gemini/antigravity/brain/28bb6312-23f7-4ccc-b11b-f0931dec210d/drone_dashboard_mockup_1770264091667.png"
                            alt="CropGun Dashboard Interface"
                            className="w-full h-auto"
                        />
                    </div>
                </div>
            </section>

            {/* How It Works Flow */}
            <section className="py-24 bg-gray-50 dark:bg-gray-900/50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">How It Works</h2>
                        <p className="text-gray-600 dark:text-gray-400">Simple, automated workflow for safe drone operations</p>
                    </div>

                    <div className="grid md:grid-cols-4 gap-8">
                        {/* Step 1 */}
                        <div className="relative">
                            <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl border border-gray-100 dark:border-gray-700 shadow-sm">
                                <div className="h-12 w-12 bg-emerald-100 rounded-xl flex items-center justify-center text-emerald-600 mb-4 dark:bg-emerald-900/30 dark:text-emerald-400">
                                    <MapPin className="h-6 w-6" />
                                </div>
                                <div className="absolute -top-3 -right-3 h-8 w-8 bg-emerald-600 text-white rounded-full flex items-center justify-center font-bold text-sm">1</div>
                                <h3 className="text-lg font-semibold mb-2 text-gray-900 dark:text-white">Create Job</h3>
                                <p className="text-sm text-gray-600 dark:text-gray-400">
                                    Define your flight location, date, and operational thresholds
                                </p>
                            </div>
                        </div>

                        {/* Step 2 */}
                        <div className="relative">
                            <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl border border-gray-100 dark:border-gray-700 shadow-sm">
                                <div className="h-12 w-12 bg-blue-100 rounded-xl flex items-center justify-center text-blue-600 mb-4 dark:bg-blue-900/30 dark:text-blue-400">
                                    <CloudRain className="h-6 w-6" />
                                </div>
                                <div className="absolute -top-3 -right-3 h-8 w-8 bg-emerald-600 text-white rounded-full flex items-center justify-center font-bold text-sm">2</div>
                                <h3 className="text-lg font-semibold mb-2 text-gray-900 dark:text-white">Auto Fetch Data</h3>
                                <p className="text-sm text-gray-600 dark:text-gray-400">
                                    System pulls real-time weather and solar data from BOM
                                </p>
                            </div>
                        </div>

                        {/* Step 3 */}
                        <div className="relative">
                            <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl border border-gray-100 dark:border-gray-700 shadow-sm">
                                <div className="h-12 w-12 bg-amber-100 rounded-xl flex items-center justify-center text-amber-600 mb-4 dark:bg-amber-900/30 dark:text-amber-400">
                                    <ShieldCheck className="h-6 w-6" />
                                </div>
                                <div className="absolute -top-3 -right-3 h-8 w-8 bg-emerald-600 text-white rounded-full flex items-center justify-center font-bold text-sm">3</div>
                                <h3 className="text-lg font-semibold mb-2 text-gray-900 dark:text-white">Safety Check</h3>
                                <p className="text-sm text-gray-600 dark:text-gray-400">
                                    Automated evaluation against your safety parameters
                                </p>
                            </div>
                        </div>

                        {/* Step 4 */}
                        <div className="relative">
                            <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl border border-gray-100 dark:border-gray-700 shadow-sm">
                                <div className="h-12 w-12 bg-green-100 rounded-xl flex items-center justify-center text-green-600 mb-4 dark:bg-green-900/30 dark:text-green-400">
                                    <CheckCircle2 className="h-6 w-6" />
                                </div>
                                <div className="absolute -top-3 -right-3 h-8 w-8 bg-emerald-600 text-white rounded-full flex items-center justify-center font-bold text-sm">4</div>
                                <h3 className="text-lg font-semibold mb-2 text-gray-900 dark:text-white">Get Clearance</h3>
                                <p className="text-sm text-gray-600 dark:text-gray-400">
                                    Receive instant go/no-go decision with detailed reasoning
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features Grid */}
            <section className="py-24 bg-white dark:bg-gray-950">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-bold text-gray-900 dark:text-white">Everything you need to fly safe</h2>
                        <p className="mt-4 text-gray-600 dark:text-gray-400">Comprehensive tools for the modern drone operator.</p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        <div className="bg-gray-50 dark:bg-gray-900 p-8 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm hover:shadow-md transition-shadow">
                            <div className="h-12 w-12 bg-blue-100 rounded-xl flex items-center justify-center text-blue-600 mb-6 dark:bg-blue-900/30 dark:text-blue-400">
                                <Wind className="h-6 w-6" />
                            </div>
                            <h3 className="text-xl font-semibold mb-3 text-gray-900 dark:text-white">BOM Weather Data</h3>
                            <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                                Real-time integration with Bureau of Meteorology for accurate wind, rain, and visibility forecasts 48 hours in advance.
                            </p>
                        </div>

                        <div className="bg-gray-50 dark:bg-gray-900 p-8 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm hover:shadow-md transition-shadow">
                            <div className="h-12 w-12 bg-amber-100 rounded-xl flex items-center justify-center text-amber-600 mb-6 dark:bg-amber-900/30 dark:text-amber-400">
                                <Sun className="h-6 w-6" />
                            </div>
                            <h3 className="text-xl font-semibold mb-3 text-gray-900 dark:text-white">Solar Monitoring</h3>
                            <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                                Track Kp indices and solar flares to avoid GNSS interference and radio blackouts during critical flights.
                            </p>
                        </div>

                        <div className="bg-gray-50 dark:bg-gray-900 p-8 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm hover:shadow-md transition-shadow">
                            <div className="h-12 w-12 bg-emerald-100 rounded-xl flex items-center justify-center text-emerald-600 mb-6 dark:bg-emerald-900/30 dark:text-emerald-400">
                                <ShieldCheck className="h-6 w-6" />
                            </div>
                            <h3 className="text-xl font-semibold mb-3 text-gray-900 dark:text-white">Automated Checks</h3>
                            <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                                Set your operational thresholds and let our engine automatically evaluate if a job is Safe, At Risk, or Unsuitable.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Mobile App Download Section */}
            <section className="py-24 bg-gradient-to-br from-emerald-50 to-teal-50 dark:from-emerald-950/20 dark:to-teal-950/20 relative overflow-hidden">
                {/* Blur background effect */}
                <div className="absolute inset-0 backdrop-blur-3xl bg-white/30 dark:bg-gray-900/30"></div>

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="text-center mb-12">
                        <Smartphone className="h-16 w-16 mx-auto mb-6 text-emerald-600 dark:text-emerald-400" />
                        <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">Download Our Mobile App</h2>
                        <p className="text-xl text-gray-600 dark:text-gray-300">
                            Manage your drone operations on the go. Available for iOS and Android.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-12 max-w-4xl mx-auto">
                        {/* iOS Download */}
                        <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl p-8 rounded-3xl border border-gray-200 dark:border-gray-700 shadow-2xl text-center">
                            <div className="inline-block p-4 bg-gray-100 dark:bg-gray-900 rounded-2xl mb-6">
                                <img
                                    src="/Users/khushalsaboo108/.gemini/antigravity/brain/28bb6312-23f7-4ccc-b11b-f0931dec210d/ios_qr_code_1770264108028.png"
                                    alt="iOS App QR Code"
                                    className="w-48 h-48 mx-auto"
                                />
                            </div>
                            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">iOS App</h3>
                            <p className="text-gray-600 dark:text-gray-400 mb-4">Scan to download from App Store</p>
                            <div className="flex items-center justify-center gap-2 text-sm text-gray-500 dark:text-gray-400">
                                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
                                </svg>
                                <span>iOS 14.0 or later</span>
                            </div>
                        </div>

                        {/* Android Download */}
                        <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl p-8 rounded-3xl border border-gray-200 dark:border-gray-700 shadow-2xl text-center">
                            <div className="inline-block p-4 bg-gray-100 dark:bg-gray-900 rounded-2xl mb-6">
                                <img
                                    src="/Users/khushalsaboo108/.gemini/antigravity/brain/28bb6312-23f7-4ccc-b11b-f0931dec210d/android_qr_code_1770264126546.png"
                                    alt="Android App QR Code"
                                    className="w-48 h-48 mx-auto"
                                />
                            </div>
                            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Android App</h3>
                            <p className="text-gray-600 dark:text-gray-400 mb-4">Scan to download from Play Store</p>
                            <div className="flex items-center justify-center gap-2 text-sm text-gray-500 dark:text-gray-400">
                                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.6 3,21.09 3,20.5M16.81,15.12L6.05,21.34L14.54,12.85L16.81,15.12M20.16,10.81C20.5,11.08 20.75,11.5 20.75,12C20.75,12.5 20.5,12.92 20.16,13.19L17.89,14.5L15.39,12L17.89,9.5L20.16,10.81M6.05,2.66L16.81,8.88L14.54,11.15L6.05,2.66Z" />
                                </svg>
                                <span>Android 8.0 or later</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
