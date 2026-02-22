import { HashRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Landing from './pages/Landing';
import Login from './pages/Login';
import LeadCapture from './pages/LeadCapture';
import AIAnalysis from './pages/AIAnalysis';
import Dashboard from './pages/Dashboard';
import LeadManagement from './pages/LeadManagement';
import AutomationSettings from './pages/AutomationSettings';

function App() {
  return (
    <HashRouter>
      <Routes>
        {/* Landing page without sidebar layout */}
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />

        {/* All other pages with sidebar + navbar layout */}
        <Route element={<Layout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/leads/capture" element={<LeadCapture />} />
          <Route path="/leads/analysis" element={<AIAnalysis />} />
          <Route path="/leads" element={<LeadManagement />} />
          <Route path="/settings" element={<AutomationSettings />} />
        </Route>
      </Routes>
    </HashRouter>
  );
}

export default App;