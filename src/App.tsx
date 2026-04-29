import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import HomePage from './components/HomePage';
import ContactsPage from './components/ContactsPage';
import HelplinePage from './components/HelplinePage';
import SafetyTipsPage from './components/SafetyTipsPage';
import FakeCallPage from './components/FakeCallPage';
import NearbyHelpPage from './components/NearbyHelpPage';
import EmergencyAlertPage from './components/EmergencyAlertPage';
import './index.css';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-900 text-gray-100">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/contacts" element={<ContactsPage />} />
          <Route path="/helpline" element={<HelplinePage />} />
          <Route path="/safety-tips" element={<SafetyTipsPage />} />
          <Route path="/fake-call" element={<FakeCallPage />} />
          <Route path="/nearby-help" element={<NearbyHelpPage />} />
          <Route path="/emergency-alert" element={<EmergencyAlertPage />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
