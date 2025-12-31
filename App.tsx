
import React from 'react';
import { HashRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { CMSProvider } from './context/CMSContext';
import { Header, Footer } from './components/Layout';
import { Home } from './pages/Home';
import { Technology } from './pages/Technology';
import { Admin } from './pages/Admin';
import { UseCases } from './pages/UseCases';
import { Team } from './pages/Team';
import { Innovation } from './pages/Innovation';
import { Demo } from './pages/Demo';

// Remaining Placeholder Pages
const PlaceholderPage = ({ title }: { title: string }) => (
  <div className="pt-40 pb-24 min-h-[60vh] flex flex-col items-center justify-center text-center space-y-6">
    <h1 className="font-orbitron text-5xl font-black text-white">{title}</h1>
    <p className="text-slate-400 text-lg">Detailed technical brief forthcoming.</p>
  </div>
);

const AppContent: React.FC = () => {
  const location = useLocation();
  const isAdmin = location.pathname.startsWith('/admin');

  return (
    <>
      {!isAdmin && <Header />}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/innovation" element={<Innovation />} />
        <Route path="/technology" element={<Technology />} />
        <Route path="/use-cases" element={<UseCases />} />
        <Route path="/demo" element={<Demo />} />
        <Route path="/team" element={<Team />} />
        <Route path="/contact" element={<PlaceholderPage title="Pilot Request" />} />
        <Route path="/admin" element={<Admin />} />
      </Routes>
      {!isAdmin && <Footer />}
    </>
  );
};

const App: React.FC = () => {
  return (
    <CMSProvider>
      <Router>
        <AppContent />
      </Router>
    </CMSProvider>
  );
};

export default App;
