import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import InstituteDashboard from './pages/InstituteDashboard';
import WhiteLabelPage from './pages/WhiteLabelPage';
import SuperAdminDashboard from './pages/SuperAdminDashboard';
import AuthPage from './pages/AuthPage';
import InstituteOnboarding from './pages/InstituteOnboarding';
import { useAppStore } from './store';

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/auth" element={<AuthPage />} />
        <Route path="/institute/onboarding" element={<InstituteOnboarding />} />
        <Route path="/institute/dashboard" element={<InstituteDashboard />} />
        <Route path="/w/:slug" element={<WhiteLabelPage />} />
        <Route path="/superadmin" element={<SuperAdminDashboard />} />
        {/* Placeholders for other flows */}
        <Route path="/agent/*" element={<div className="p-10 text-center">Agent Flow: TBD</div>} />
        <Route path="/counsellor/*" element={<div className="p-10 text-center">Counsellor Flow: TBD</div>} />
        <Route path="/student/*" element={<div className="p-10 text-center">Student Flow: TBD</div>} />
      </Routes>
    </Router>
  );
}
