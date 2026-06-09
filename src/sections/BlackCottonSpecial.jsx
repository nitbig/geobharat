import React, { useState } from 'react';
import { motion } from 'motion/react';
import { AlertTriangle, Droplets, ShieldAlert, Wrench } from 'lucide-react';
import { Link } from 'react-router-dom';

const BlackCottonSpecial = () => {
  const [moisture, setMoisture] = useState(50); // 0 to 100
  
  // Calculate swelling based on moisture
  const swellFactor = 1 + (moisture / 100) * 0.4; // Max 40% volume change
  const crackOpacity = 1 - (moisture / 100);

  return (
    <section className="bg-charcoal-950 py-24 border-t border-clay-800 relative overflow-hidden">
      {/* Background Warning Stripes */}
      <div className="absolute inset-0 opacity-5" 
           style={{ 
             backgroundImage: 'repeating-linear-gradient(45deg, #C75B39 0, #C75B39 20px, transparent 20px, transparent 40px)' 
           }}>
      </div>

      <div className="container-max px-4 md:px-8 mx-auto relative z-10">
        
        {/* Header */}
        <div className="mb-16 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-terracotta-500/20 border border-terracotta-500/50 text-xs font-semibold uppercase tracking-widest text-terracotta-400 mb-4">
            <AlertTriangle size={14} /> Critical Engineering Challenge
          </div>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-cream mb-6">
            The <span className="text-terracotta-500">Black Cotton</span> Menace
          </h2>
          <p className="text-slate-300 text-lg leading-relaxed">
            Covering over 20% of India's land area, Black Cotton Soil (Regur) is infamous in geotechnical engineering for its highly expansive nature due to the presence of montmorillonite clay minerals.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Interactive Simulation Panel */}
          <div className="glass p-8 rounded-2xl border border-terracotta-500/30 shadow-glow-terracotta relative">
            <h3 className="text-xl font-display font-bold text-cream mb-6 flex items-center gap-2">
              <Droplets className="text-river-400" /> Interactive Moisture Cycle
            </h3>
            
            <div className="mb-8">
              <div className="flex justify-between text-xs text-slate-400 uppercase tracking-widest mb-2 font-semibold">
                <span>Summer (Dry & Cracked)</span>
                <span>Monsoon (Wet & Swelled)</span>
              </div>
              <input 
                type="range" 
                min="0" 
                max="100" 
                value={moisture} 
                onChange={(e) => setMoisture(Number(e.target.value))}
                className="w-full h-2 bg-charcoal-900 rounded-lg appearance-none cursor-pointer accent-terracotta-500"
              />
              <div className="text-center mt-4 text-sm font-medium text-sand-300">
                Current Moisture Content: {moisture}%
              </div>
            </div>

            {/* Visualizer Window */}
            <div className="h-64 bg-midnight-900 rounded-xl relative overflow-hidden border border-clay-800 flex items-end justify-center perspective-1000">
              
              {/* Foundation Structure */}
              <div 
                className="absolute w-32 bg-cream/90 flex flex-col items-center justify-center z-10 bottom-16 shadow-lg border-2 border-slate-600 transition-all duration-300 ease-in-out"
                style={{ 
                  height: '80px',
                  transform: `translateY(${-(swellFactor - 1) * 80}px) rotate(${(moisture < 30) ? 3 : 0}deg)`,
                  borderBottom: (moisture < 30) ? '2px solid #C75B39' : '2px solid #556B2F'
                }}
              >
                <div className="font-display font-bold text-charcoal-950 text-sm">FOOTING</div>
                {(moisture < 30) && <div className="absolute -right-16 text-terracotta-500 text-xs font-bold bg-charcoal-950 px-2 py-1 rounded">Differential Settlement!</div>}
                {(moisture > 80) && <div className="absolute -left-12 -top-8 text-river-400 text-xs font-bold bg-charcoal-950 px-2 py-1 rounded">Upward Thrust!</div>}
              </div>

              {/* Soil Block */}
              <div 
                className="w-full bg-[#2A2A2A] relative flex items-center justify-center transition-all duration-300 ease-in-out border-t-4 border-t-[#111]"
                style={{ 
                  height: `${120 * swellFactor}px`,
                }}
              >
                {/* Cracks SVG overlay */}
                <svg className="absolute inset-0 w-full h-full transition-opacity duration-300" style={{ opacity: crackOpacity }}>
                  <path d="M50,0 L60,40 L40,80 L70,120" stroke="#111" strokeWidth="3" fill="none" />
                  <path d="M150,0 L140,50 L160,90 L130,120" stroke="#111" strokeWidth="4" fill="none" />
                  <path d="M250,0 L270,30 L250,70 L280,120" stroke="#111" strokeWidth="2" fill="none" />
                  <path d="M350,0 L340,60 L360,100 L330,120" stroke="#111" strokeWidth="3" fill="none" />
                </svg>
                
                <span className="text-[#555] font-bold tracking-widest text-xl z-0">EXPANSIVE CLAY</span>
              </div>
            </div>
            
          </div>

          {/* Info Panels */}
          <div className="space-y-6">
            
            <div className="glass-light p-6 rounded-xl border-l-4 border-l-terracotta-500">
              <h4 className="text-lg font-display font-bold text-cream mb-2 flex items-center gap-2">
                <ShieldAlert size={18} className="text-terracotta-500"/> Failure Mechanisms
              </h4>
              <p className="text-sm text-slate-300 leading-relaxed mb-4">
                During monsoon, the soil absorbs water and swells heavily, creating massive upward pressure. In summer, it loses moisture and shrinks, causing deep cracks. This continuous cycle causes severe differential settlement, destroying foundations and road pavements.
              </p>
              <Link to="/case-studies" className="text-xs font-bold text-terracotta-400 uppercase tracking-wider hover:text-sand-300 transition-colors">
                View related case studies →
              </Link>
            </div>

            <div className="glass-light p-6 rounded-xl border-l-4 border-l-olive-500">
              <h4 className="text-lg font-display font-bold text-cream mb-4 flex items-center gap-2">
                <Wrench size={18} className="text-olive-400"/> Engineering Solutions
              </h4>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <li className="bg-charcoal-900/50 p-3 rounded border border-clay-800 text-sm text-slate-300">
                  <strong className="text-cream block mb-1">Under-reamed Piles</strong>
                  Anchors foundation below active zone
                </li>
                <li className="bg-charcoal-900/50 p-3 rounded border border-clay-800 text-sm text-slate-300">
                  <strong className="text-cream block mb-1">Lime Stabilization</strong>
                  Reduces plasticity index
                </li>
                <li className="bg-charcoal-900/50 p-3 rounded border border-clay-800 text-sm text-slate-300">
                  <strong className="text-cream block mb-1">Sand Cushioning</strong>
                  Absorbs swelling pressure
                </li>
                <li className="bg-charcoal-900/50 p-3 rounded border border-clay-800 text-sm text-slate-300">
                  <strong className="text-cream block mb-1">Moisture Barriers</strong>
                  Prevents water ingress
                </li>
              </ul>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default BlackCottonSpecial;
