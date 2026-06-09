import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { soilData } from '../data/soilData';
import { ArrowLeft, Activity, Shield, Droplets, ThermometerSun, AlertTriangle, ArrowUpCircle } from 'lucide-react';

const SoilDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [soil, setSoil] = useState(null);
  const [activeTab, setActiveTab] = useState('engineering');

  useEffect(() => {
    const foundSoil = soilData.find(s => s.id === id);
    if (foundSoil) {
      setSoil(foundSoil);
      window.scrollTo(0, 0);
    } else {
      navigate('/soil-types');
    }
  }, [id, navigate]);

  if (!soil) return null;

  return (
    <div className="min-h-screen pt-24 pb-12">
      <div className="container-max px-4 md:px-8 mx-auto">
        
        {/* Navigation & Header */}
        <div className="mb-8">
          <Link to="/soil-types" className="inline-flex items-center gap-2 text-sand-300 hover:text-terracotta-400 transition-colors mb-6 text-sm font-medium">
            <ArrowLeft size={16} /> Back to Soil Types
          </Link>
          
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <div className="inline-block px-3 py-1 rounded bg-charcoal-900 border border-clay-800 text-xs font-semibold uppercase tracking-widest text-slate-400 mb-3">
                Geotechnical Profile
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-cream mb-2 flex items-center gap-4">
                {soil.name}
                <span 
                  className="w-6 h-6 rounded-full shadow-glow-terracotta inline-block"
                  style={{ backgroundColor: soil.colorHex }}
                ></span>
              </h1>
              <p className="text-xl text-slate-400 font-display">{soil.basicInfo.texture}</p>
            </div>
            
            <div className="flex gap-2">
              {['engineering', 'applications', 'improvements'].map(tab => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-6 py-3 rounded-lg font-medium text-sm transition-all ${
                    activeTab === tab 
                      ? 'bg-terracotta-500 text-cream shadow-elevation-2' 
                      : 'glass text-slate-400 hover:text-sand-300'
                  }`}
                >
                  {tab.charAt(0).toUpperCase() + tab.slice(1)}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Content Area */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Main Panel */}
          <div className="lg:col-span-2 space-y-8">
            
            {/* Engineering Tab */}
            {activeTab === 'engineering' && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-8"
              >
                {/* Basic Details */}
                <div className="glass p-8 rounded-2xl">
                  <h3 className="text-2xl font-display font-bold text-cream mb-6">Formation & Distribution</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div>
                      <h4 className="text-xs uppercase tracking-widest text-slate-500 mb-2">Formation</h4>
                      <p className="text-cream">{soil.basicInfo.formation}</p>
                    </div>
                    <div>
                      <h4 className="text-xs uppercase tracking-widest text-slate-500 mb-2">Distribution</h4>
                      <p className="text-cream">{soil.basicInfo.distribution}</p>
                    </div>
                    <div>
                      <h4 className="text-xs uppercase tracking-widest text-slate-500 mb-2">Color & Minerals</h4>
                      <p className="text-cream">{soil.basicInfo.color}. {soil.basicInfo.minerals}</p>
                    </div>
                  </div>
                </div>

                {/* Key Properties Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="glass-light p-6 rounded-xl border-l-4 border-l-river-500 flex items-start gap-4">
                    <Droplets className="text-river-400 shrink-0" size={24} />
                    <div>
                      <h4 className="text-sm font-semibold text-slate-400 mb-1">Plasticity & Permeability</h4>
                      <p className="text-cream mb-1">PI: {soil.engineering.plasticity}</p>
                      <p className="text-sm text-slate-300">Permeability: {soil.engineering.permeability}</p>
                    </div>
                  </div>
                  
                  <div className="glass-light p-6 rounded-xl border-l-4 border-l-olive-500 flex items-start gap-4">
                    <Shield className="text-olive-400 shrink-0" size={24} />
                    <div>
                      <h4 className="text-sm font-semibold text-slate-400 mb-1">Strength & Compressibility</h4>
                      <p className="text-cream mb-1">{soil.engineering.shearStrength}</p>
                      <p className="text-sm text-slate-300">Compressibility: {soil.engineering.compressibility}</p>
                    </div>
                  </div>
                  
                  <div className="glass-light p-6 rounded-xl border-l-4 border-l-terracotta-500 flex items-start gap-4">
                    <Activity className="text-terracotta-400 shrink-0" size={24} />
                    <div>
                      <h4 className="text-sm font-semibold text-slate-400 mb-1">Bearing Capacity</h4>
                      <p className="text-xl font-bold text-cream">{soil.engineering.bearingCapacity}</p>
                    </div>
                  </div>
                  
                  <div className="glass-light p-6 rounded-xl border-l-4 border-l-sand-400 flex items-start gap-4">
                    <ThermometerSun className="text-sand-400 shrink-0" size={24} />
                    <div>
                      <h4 className="text-sm font-semibold text-slate-400 mb-1">Swelling Potential</h4>
                      <p className="text-cream">{soil.engineering.swellingPotential}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Applications Tab */}
            {activeTab === 'applications' && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-6"
              >
                <div className="glass p-8 rounded-2xl">
                  <h3 className="text-2xl font-display font-bold text-cream mb-6">Construction Suitability</h3>
                  
                  <div className="space-y-6">
                    {Object.entries(soil.applications).map(([key, rating]) => (
                      <div key={key} className="flex flex-col sm:flex-row sm:items-center gap-4">
                        <div className="w-32 text-sm font-medium uppercase tracking-wider text-slate-400">
                          {key}
                        </div>
                        <div className="flex-grow flex gap-1">
                          {[1, 2, 3, 4, 5].map(star => (
                            <div 
                              key={star} 
                              className={`h-2 flex-grow rounded-full ${star <= rating ? 'bg-terracotta-500 shadow-glow-terracotta' : 'bg-clay-800'}`}
                            ></div>
                          ))}
                        </div>
                        <div className="w-12 text-right font-display font-bold text-cream">
                          {rating}/5
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                
                <div className="glass-light p-6 rounded-xl border border-olive-500/30">
                  <h4 className="text-lg font-display font-bold text-olive-400 mb-2">Engineering Verdict</h4>
                  <p className="text-slate-300 leading-relaxed">
                    Based on geotechnical properties, {soil.name.toLowerCase()} is {
                      soil.applications.foundation >= 4 ? 'highly recommended' :
                      soil.applications.foundation >= 3 ? 'moderately suitable' :
                      'poorly suited'
                    } for shallow foundations. For highway construction, it serves as a {
                      soil.applications.road >= 4 ? 'excellent' :
                      soil.applications.road >= 3 ? 'fair' :
                      'poor'
                    } subgrade material.
                  </p>
                </div>
              </motion.div>
            )}

            {/* Improvements Tab */}
            {activeTab === 'improvements' && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-6"
              >
                <div className="glass p-8 rounded-2xl border-t-4 border-t-river-500">
                  <h3 className="text-2xl font-display font-bold text-cream mb-6 flex items-center gap-3">
                    <ArrowUpCircle className="text-river-400" /> Ground Improvement
                  </h3>
                  <ul className="space-y-4">
                    {soil.improvements.map((imp, i) => (
                      <li key={i} className="flex gap-4 p-4 rounded-xl bg-charcoal-900/50 border border-clay-800">
                        <div className="w-8 h-8 rounded-full bg-river-500/20 text-river-400 flex items-center justify-center shrink-0 font-bold">
                          {i + 1}
                        </div>
                        <div className="pt-1 text-cream font-medium">{imp}</div>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            )}

          </div>
          
          {/* Sidebar */}
          <div className="space-y-6">
            
            {/* Challenges Alert */}
            <div className="glass p-6 rounded-2xl border-l-4 border-l-terracotta-500 relative overflow-hidden">
              <div className="absolute right-0 top-0 opacity-5 transform translate-x-1/4 -translate-y-1/4">
                <AlertTriangle size={150} />
              </div>
              <h3 className="text-xl font-display font-bold text-terracotta-400 mb-4 flex items-center gap-2 relative z-10">
                <AlertTriangle size={20} /> Major Challenges
              </h3>
              <ul className="space-y-3 relative z-10">
                {soil.challenges.map((challenge, index) => (
                  <li key={index} className="flex gap-3 text-sm text-slate-300">
                    <span className="text-terracotta-500 mt-1 shrink-0">■</span>
                    {challenge}
                  </li>
                ))}
              </ul>
            </div>
            
            {/* Related Modules CTA */}
            <div className="glass-light p-6 rounded-2xl">
              <h3 className="text-sm font-semibold uppercase tracking-widest text-sand-300 mb-4">Related Modules</h3>
              <div className="space-y-3">
                <Link to="/foundations" className="block p-3 rounded-lg bg-charcoal-900/80 hover:bg-terracotta-500/20 transition-colors text-sm text-cream border border-clay-800 hover:border-terracotta-500/50">
                  Foundation Selection Guide
                </Link>
                <Link to="/lab" className="block p-3 rounded-lg bg-charcoal-900/80 hover:bg-terracotta-500/20 transition-colors text-sm text-cream border border-clay-800 hover:border-terracotta-500/50">
                  Virtual Lab Tests
                </Link>
              </div>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
};

export default SoilDetail;
