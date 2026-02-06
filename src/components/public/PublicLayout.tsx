import { Outlet, Link } from 'react-router-dom';
import { PublicNavbar } from './PublicNavbar';

export function PublicLayout() {
    return (
        <div className="min-h-screen bg-white dark:bg-gray-950 font-sans text-gray-900 dark:text-gray-100">
            <PublicNavbar />
            <main className="pt-16">
                <Outlet />
            </main>
            <footer className="bg-gray-50 dark:bg-gray-900 py-12 border-t border-gray-200 dark:border-gray-800">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                        <div className="col-span-1 md:col-span-2">
                            <span className="font-bold text-xl text-gray-900 dark:text-white">CropGun</span>
                            <p className="mt-4 text-sm text-gray-600 dark:text-gray-400 max-w-xs">
                                Advanced agricultural drone operations management with integrated weather and solar intelligence.
                            </p>
                        </div>
                        <div>
                            <h3 className="text-sm font-semibold text-gray-900 dark:text-white uppercase tracking-wider">Product</h3>
                            <ul className="mt-4 space-y-2">
                                <li><Link to="/products" className="text-sm text-gray-600 hover:text-emerald-600 dark:text-gray-400">Features</Link></li>
                                <li><Link to="/products" className="text-sm text-gray-600 hover:text-emerald-600 dark:text-gray-400">Pricing</Link></li>
                                <li><a href="#" className="text-sm text-gray-600 hover:text-emerald-600 dark:text-gray-400">API</a></li>
                            </ul>
                        </div>
                        <div>
                            <h3 className="text-sm font-semibold text-gray-900 dark:text-white uppercase tracking-wider">Company</h3>
                            <ul className="mt-4 space-y-2">
                                <li><a href="#" className="text-sm text-gray-600 hover:text-emerald-600 dark:text-gray-400">About</a></li>
                                <li><Link to="/contact" className="text-sm text-gray-600 hover:text-emerald-600 dark:text-gray-400">Contact</Link></li>
                                <li><Link to="/privacy" className="text-sm text-gray-600 hover:text-emerald-600 dark:text-gray-400">Privacy</Link></li>
                                <li><Link to="/terms" className="text-sm text-gray-600 hover:text-emerald-600 dark:text-gray-400">Terms</Link></li>
                            </ul>
                        </div>
                    </div>
                    <div className="mt-12 border-t border-gray-200 dark:border-gray-800 pt-8 text-center">
                        <p className="text-sm text-gray-500">&copy; 2026 CropGun Inc. All rights reserved.</p>
                    </div>
                </div>
            </footer>
        </div>
    );
}
