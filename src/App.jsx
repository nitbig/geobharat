import React, { Suspense, lazy } from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Lazy load pages for better performance
const Home = lazy(() => import('./pages/Home'));
const SoilMap = lazy(() => import('./pages/SoilMap'));
const SoilTypes = lazy(() => import('./pages/SoilTypes'));
const SoilDetail = lazy(() => import('./pages/SoilDetail'));
const EngineeringProperties = lazy(() => import('./pages/EngineeringProperties'));
const Foundations = lazy(() => import('./pages/Foundations'));
const Highway = lazy(() => import('./pages/Highway'));
const VirtualLab = lazy(() => import('./pages/VirtualLab'));
const CaseStudies = lazy(() => import('./pages/CaseStudies'));
const LearningHub = lazy(() => import('./pages/LearningHub'));
const SoilProfileVisualizer = lazy(() => import('./pages/SoilProfileVisualizer'));

// Loading fallback component
const PageLoader = () => (
  <div className="min-h-screen flex items-center justify-center bg-charcoal-950">
    <div className="flex flex-col items-center gap-4">
      <div className="w-12 h-12 border-4 border-clay-800 border-t-terracotta-500 rounded-full animate-spin"></div>
      <p className="text-sand-300 font-medium animate-pulse">Loading module...</p>
    </div>
  </div>
);

function App() {
  return (
    <div className="min-h-screen flex flex-col bg-charcoal-950 text-cream selection:bg-terracotta-500/30">
      <Navbar />
      
      <main className="flex-grow">
        <Suspense fallback={<PageLoader />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/map" element={<SoilMap />} />
            <Route path="/soil-types" element={<SoilTypes />} />
            <Route path="/soil/:id" element={<SoilDetail />} />
            <Route path="/engineering" element={<EngineeringProperties />} />
            <Route path="/foundations" element={<Foundations />} />
            <Route path="/highway" element={<Highway />} />
            <Route path="/lab" element={<VirtualLab />} />
            <Route path="/case-studies" element={<CaseStudies />} />
            <Route path="/profile-visualizer" element={<SoilProfileVisualizer />} />
            <Route path="/quiz" element={<LearningHub />} />
            <Route path="/learning-hub" element={<LearningHub />} />
          </Routes>
        </Suspense>
      </main>

      <Footer />
    </div>
  );
}

export default App;
