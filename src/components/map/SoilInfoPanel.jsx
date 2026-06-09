import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Shield, ArrowRight, Activity, ThermometerSun, Droplets } from 'lucide-react';
import { Link } from 'react-router-dom';

const SoilInfoPanel = ({ selectedState, selectedSoil, onClose }) => {
  return (
    <AnimatePresence>
      {selectedState && selectedSoil && (
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 20 }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
          className="absolute right-4 top-4 bottom-4 w-80 glass-strong shadow-elevation-4 rounded-xl flex flex-col overflow-hidden z-20"
        >
          {/* Header */}
          <div 
            className="p-4 relative"
            style={{ 
              background: `linear-gradient(135deg, ${selectedSoil.colorHex}dd, ${selectedSoil.colorHex}66, transparent)`
            }}
          >
            <button 
              onClick={onClose}
              className="absolute top-4 right-4 p-1 rounded-full bg-charcoal-900/50 text-cream hover:bg-terracotta-500 transition-colors"
            >
              <X size={16} />
            </button>
            <span className="text-xs font-semibold uppercase tracking-wider text-charcoal-950 bg-cream/90 px-2 py-0.5 rounded-sm inline-block mb-2">
              {selectedState}
            </span>
            <h3 className="text-2xl font-display font-bold text-cream drop-shadow-md">
              {selectedSoil.name}
            </h3>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto p-4 custom-scrollbar">
            
            <div className="mb-6">
              <p className="text-sm text-slate-300 leading-relaxed">
                {selectedSoil.basicInfo.formation}
              </p>
            </div>

            <div className="space-y-4 mb-6">
              <h4 className="text-xs font-semibold uppercase tracking-widest text-sand-300 border-b border-clay-800/50 pb-1">Engineering Profile</h4>
              
              <div className="flex items-start gap-3">
                <div className="mt-0.5 text-river-400"><Droplets size={16} /></div>
                <div>
                  <div className="text-xs text-slate-400">Plasticity</div>
                  <div className="text-sm text-cream font-medium">{selectedSoil.engineering.plasticity}</div>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <div className="mt-0.5 text-terracotta-400"><Activity size={16} /></div>
                <div>
                  <div className="text-xs text-slate-400">Bearing Capacity</div>
                  <div className="text-sm text-cream font-medium">{selectedSoil.engineering.bearingCapacity}</div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="mt-0.5 text-olive-400"><Shield size={16} /></div>
                <div>
                  <div className="text-xs text-slate-400">Shear Strength</div>
                  <div className="text-sm text-cream font-medium">{selectedSoil.engineering.shearStrength}</div>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <div className="mt-0.5 text-sand-400"><ThermometerSun size={16} /></div>
                <div>
                  <div className="text-xs text-slate-400">Swelling Potential</div>
                  <div className="text-sm text-cream font-medium">{selectedSoil.engineering.swellingPotential}</div>
                </div>
              </div>
            </div>

            <div className="space-y-3 mb-6">
              <h4 className="text-xs font-semibold uppercase tracking-widest text-sand-300 border-b border-clay-800/50 pb-1">Top Challenges</h4>
              <ul className="text-sm text-slate-300 space-y-2">
                {selectedSoil.challenges.slice(0,2).map((c, i) => (
                  <li key={i} className="flex gap-2">
                    <span className="text-terracotta-500 shrink-0">•</span> 
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
            </div>

          </div>

          {/* Footer CTA */}
          <div className="p-4 border-t border-clay-800/50 bg-charcoal-900/50">
            <Link 
              to={`/soil/${selectedSoil.id}`}
              className="w-full btn-primary justify-center text-sm py-2.5"
            >
              Full Engineering Report
              <ArrowRight size={16} />
            </Link>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default SoilInfoPanel;
