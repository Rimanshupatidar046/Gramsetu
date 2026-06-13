import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './components/Home';
import BookingPage from './components/BookingPage';
import FarmerDashboard from './components/FarmerDashboard';
import FarmerSoilAdvisor from './components/FarmerSoilAdvisor';
import FarmerCoopHub from './components/FarmerCoopHub';
import ProviderDispatcher from './components/ProviderDispatcher';
import ProviderMaintenance from './components/ProviderMaintenance';
import AllServices from './components/AllServices';
import Navbar from './components/Navbar';
import FindJobs from './components/FindJobs';
import VoiceAssistant from './components/VoiceAssistant';
import AdminDashboard from './components/AdminDashboard';
import MandiBhav from './components/MandiBhav';
import Lenis from 'lenis';


export default function App() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/book/:serviceId" element={<BookingPage />} />
        <Route path="/all-items" element={<AllServices />} />
        <Route path="/farmer-dashboard" element={<FarmerDashboard initialTab="farmer" />} />
        <Route path="/provider-dashboard" element={<FarmerDashboard initialTab="provider" />} />
        <Route path="/farmer/soil-advisor" element={<FarmerSoilAdvisor />} />
        <Route path="/farmer/coop-buying" element={<FarmerCoopHub />} />
        <Route path="/provider/route-optimizer" element={<ProviderDispatcher />} />
        <Route path="/provider/maintenance" element={<ProviderMaintenance />} />
        <Route path="/find-jobs" element={<div className="min-h-screen bg-beige/30 pt-28 pb-16 px-6"><div className="max-w-7xl mx-auto"><FindJobs /></div></div>} />
        <Route path="/voice-assistant" element={<div className="min-h-screen bg-beige/30 pt-28 pb-16 px-6"><div className="max-w-7xl mx-auto"><VoiceAssistant /></div></div>} />
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/mandi-bhav" element={<MandiBhav />} />
      </Routes>
    </BrowserRouter>
  );
}


