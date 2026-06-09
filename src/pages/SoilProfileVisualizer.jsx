import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Layers, ArrowDown, Droplets, Mountain } from 'lucide-react';

const profiles = {
  alluvial: {
    name: "Typical Indo-Gangetic Alluvial Profile",
    layers: [
      { depth: "0 - 1m", name: "Topsoil (Silty Sand)", color: "#8B7355", desc: "Loose, rich in organic matter. High permeability.", bearing: "100 kN/m²" },
      { depth: "1 - 4m", name: "Sandy Silt / Clayey Silt", color: "#A0522D", desc: "Medium dense. Moderate compressibility.", bearing: "150 kN/m²" },
      { depth: "4 - 10m+", name: "Dense Sand / Gravel", color: "#CD853F", desc: "Very dense, excellent bearing stratum for deep foundations.", bearing: "400+ kN/m²" }
    ],
    waterTable: "3m"
  },
  blackCotton: {
    name: "Deccan Plateau Black Cotton Profile",
    layers: [
      { depth: "0 - 2m", name: "Expansive Clay (Regur)", color: "#1A1A1A", desc: "Highly plastic, severe swelling/shrinkage. Cracks in summer.", bearing: "50-100 kN/m²" },
      { depth: "2 - 5m", name: "Yellowish Clayey Silt (Moorum)", color: "#8B6508", desc: "Non-expansive, weathered basalt. Good bearing stratum.", bearing: "250 kN/m²" },
      { depth: "5m+", name: "Hard Basalt Rock", color: "#2F4F4F", desc: "Solid bedrock. Infinite bearing capacity for practical purposes.", bearing: "1000+ kN/m²" }
    ],
    waterTable: "6m"
  }
};

const SoilProfileVisualizer = () => {
  const [activeProfile, setActiveProfile] = useState('blackCotton');
  const profileData = profiles[activeProfile];

  return (
    <div className="min-h-screen pt-24 pb-12">
      <div className="container-max px-4 md:px-8 mx-auto">
        
        {/* Header */}
        <div className="mb-12 text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full glass mb-6 text-olive-400">
            <Layers size={32} />
          </div>
          <h1 className="text-4xl md:text-5xl font-display font-bold text-cream mb-4">Soil Profile Visualizer</h1>
          <p className="text-slate-400 text-lg">
            Explore the vertical cross-section of ground strata to understand how properties change with depth.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 max-w-5xl mx-auto">
          
          {/* Controls */}
          <div className="lg:col-span-4 space-y-6">
            <div className="glass p-6 rounded-2xl">
              <h3 className="text-sm font-semibold uppercase tracking-widest text-sand-300 mb-4">Select Region Profile</h3>
              <div className="space-y-3">
                <button
                  onClick={() => setActiveProfile('blackCotton')}
                  className={`w-full text-left px-4 py-3 rounded-xl font-medium transition-all ${activeProfile === 'blackCotton' ? 'bg-terracotta-500 text-cream' : 'bg-charcoal-900 border border-clay-800 text-slate-400 hover:text-cream'}`}
                >
                  Deccan Plateau (Expansive)
                </button>
                <button
                  onClick={() => setActiveProfile('alluvial')}
                  className={`w-full text-left px-4 py-3 rounded-xl font-medium transition-all ${activeProfile === 'alluvial' ? 'bg-river-500 text-cream' : 'bg-charcoal-900 border border-clay-800 text-slate-400 hover:text-cream'}`}
                >
                  Indo-Gangetic (Alluvial)
                </button>
              </div>
            </div>

            <div className="glass-light p-6 rounded-2xl border border-clay-800/50">
              <h4 className="font-display font-bold text-cream mb-2 text-lg">Geotech Insights</h4>
              <p className="text-sm text-slate-400 leading-relaxed mb-4">
                Soil properties vary dramatically with depth. Foundation design requires mapping these strata via boreholes.
              </p>
              <div className="bg-charcoal-950 p-4 rounded-xl border border-clay-800 text-xs text-slate-300 space-y-2">
                <div className="flex items-center gap-2"><ArrowDown size={14} className="text-sand-400"/> Depth determines pile length</div>
                <div className="flex items-center gap-2"><Droplets size={14} className="text-river-400"/> Water table drops bearing capacity by ~50%</div>
                <div className="flex items-center gap-2"><Mountain size={14} className="text-olive-400"/> Rock strata acts as end-bearing support</div>
              </div>
            </div>
          </div>

          {/* Visualizer */}
          <div className="lg:col-span-8 glass p-8 rounded-3xl relative overflow-hidden flex flex-col items-center">
            <h2 className="text-2xl font-display font-bold text-cream mb-8 text-center">{profileData.name}</h2>
            
            <div className="relative w-full max-w-lg flex">
              
              {/* Depth Scale */}
              <div className="w-16 shrink-0 border-r-2 border-slate-600 flex flex-col justify-between items-end pr-2 py-4 text-xs font-mono text-slate-400 h-[500px]">
                <span>0m (GL)</span>
                <span>2m</span>
                <span>4m</span>
                <span>6m</span>
                <span>8m</span>
                <span>10m</span>
              </div>

              {/* Strata */}
              <div className="flex-1 flex flex-col h-[500px] relative">
                
                {/* Water Table Indicator */}
                <div 
                  className="absolute left-0 w-full border-t border-dashed border-river-400 z-20 flex items-start pl-2"
                  style={{ top: profileData.waterTable === '3m' ? '30%' : '60%' }}
                >
                  <span className="text-river-400 text-xs font-bold bg-charcoal-900 px-1 transform -translate-y-1/2 flex items-center gap-1">
                    <Droplets size={12}/> WT ({profileData.waterTable})
                  </span>
                </div>

                {profileData.layers.map((layer, idx) => (
                  <motion.div
                    key={`${activeProfile}-${idx}`}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.15 }}
                    className="w-full relative group border-b border-black/20"
                    style={{ 
                      flex: idx === 0 ? 2 : idx === 1 ? 3 : 5, 
                      backgroundColor: layer.color 
                    }}
                  >
                    {/* Layer Info Overlay (Hover) */}
                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-center px-6 z-10 backdrop-blur-sm">
                      <h4 className="text-xl font-display font-bold text-white mb-1">{layer.name}</h4>
                      <p className="text-sm text-gray-300 mb-2">{layer.desc}</p>
                      <div className="inline-block px-2 py-1 bg-white/20 rounded text-xs font-bold text-white w-max">
                        SBC: {layer.bearing}
                      </div>
                    </div>

                    {/* Default Label */}
                    <div className="absolute inset-0 flex items-center justify-center opacity-100 group-hover:opacity-0 transition-opacity duration-300 pointer-events-none">
                      <span className="text-white/80 font-display font-bold tracking-widest uppercase drop-shadow-md">
                        {layer.name.split(' ')[0]}
                      </span>
                    </div>

                  </motion.div>
                ))}
              </div>

            </div>
          </div>

        </div>

      </div>
    </div>
  );
};

export default SoilProfileVisualizer;
