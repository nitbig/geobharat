import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { soilData } from '../data/soilData';
import { ArrowRight, Info, Activity } from 'lucide-react';

const SoilTypes = () => {
  return (
    <div className="min-h-screen pt-24 pb-12">
      <div className="container-max px-4 md:px-8 mx-auto">
        
        {/* Header */}
        <div className="mb-12 text-center max-w-3xl mx-auto">
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-display font-bold text-cream mb-4"
          >
            Major Soil Types
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-slate-400 text-lg"
          >
            Explore the 8 fundamental soil groups dictating infrastructure design and foundation engineering across India.
          </motion.p>
        </div>

        {/* Soil Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {soilData.map((soil, index) => (
            <motion.div
              key={soil.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.05 }}
              className="glass hover-lift flex flex-col h-full rounded-2xl overflow-hidden group border-t-4"
              style={{ borderTopColor: soil.colorHex }}
            >
              {/* Card Header */}
              <div 
                className="p-6 relative overflow-hidden"
                style={{ background: `linear-gradient(to bottom, ${soil.colorHex}22, transparent)` }}
              >
                <div className="absolute top-0 right-0 w-32 h-32 transform translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl opacity-20" style={{ backgroundColor: soil.colorHex }}></div>
                
                <h3 className="text-2xl font-display font-bold text-cream mb-1 group-hover:text-sand-300 transition-colors">
                  {soil.name}
                </h3>
                <p className="text-xs text-slate-400 uppercase tracking-wider font-semibold">
                  {soil.basicInfo.texture}
                </p>
              </div>

              {/* Card Body */}
              <div className="p-6 flex-grow flex flex-col gap-4 border-t border-clay-800/30">
                <p className="text-sm text-slate-300 line-clamp-3">
                  {soil.basicInfo.formation}
                </p>
                
                <div className="mt-auto space-y-3 pt-4 border-t border-clay-800/50">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-400 flex items-center gap-1"><Info size={14}/> Swelling</span>
                    <span className="text-cream font-medium">{soil.engineering.swellingPotential}</span>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-400 flex items-center gap-1"><Activity size={14}/> Bearing Capacity</span>
                    <span className="text-cream font-medium">{soil.engineering.bearingCapacity}</span>
                  </div>
                </div>
              </div>

              {/* Card Footer */}
              <Link 
                to={`/soil/${soil.id}`}
                className="p-4 bg-charcoal-900/50 flex items-center justify-between text-sm font-medium text-sand-300 hover:bg-terracotta-500 hover:text-cream transition-colors"
              >
                <span>View Engineering Report</span>
                <ArrowRight size={16} className="transform group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default SoilTypes;
