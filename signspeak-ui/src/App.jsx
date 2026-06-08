import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Workflow from './components/Workflow';
import Features from './components/Features';
import TechStack from './components/TechStack';
import SOSAlert from './components/SOSAlert';
import LiveDemo from './components/LiveDemo';

// Simple wrapper for the landing page content
const LandingPage = () => (
  <>
    <Navbar />
    <Hero />
    <Workflow />
    <Features />
    <TechStack />
    <SOSAlert />
  </>
);

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-white font-sans">
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/demo" element={<LiveDemo />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;