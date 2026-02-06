import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
// import { AdminLayout } from './components/layout/AdminLayout';
// import { PublicLayout } from './components/public/PublicLayout';

// // Public Pages
// import { LandingPage } from './pages/public/LandingPage';
// import { ProductsPage } from './pages/public/ProductsPage';
// import { ServicesPage } from './pages/public/ServicesPage';
// import { ContactPage } from './pages/public/ContactPage';
// import { PrivacyPolicy } from './pages/public/PrivacyPolicy';
// import { Terms } from './pages/public/Terms';

// // Admin Pages
// import { Dashboard } from './pages/Dashboard';
// import { JobsPage } from './pages/JobsPage';
// import { CreateJobPage } from './pages/CreateJobPage';
// import { SchedulePage } from './pages/SchedulePage';
import { ComingSoonPage } from './pages/public/ComingSoonPage';

function App() {
  return (
    <Router>
      <Routes>
        {/* Public Routes */}
        {/* <Route element={<PublicLayout />}>
          <Route path="/" element={<LandingPage />} />
          <Route path="/products" element={<ProductsPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/privacy" element={<PrivacyPolicy />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="/register" element={<div className="p-20 text-center">Registration Flow</div>} />
        </Route> */}

        {/* Admin Routes */}
        {/* <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="jobs" element={<JobsPage />} />
          <Route path="jobs/new" element={<CreateJobPage />} />
          <Route path="schedule" element={<SchedulePage />} />
          <Route path="settings" element={<div className="p-4">Settings Page (Coming Soon)</div>} />
        </Route> */}

        <Route path="*" element={<ComingSoonPage />} />

      </Routes>
    </Router>
  );
}

export default App;
