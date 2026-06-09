import React from 'react';
import { motion } from 'motion/react';

const FoundationDiagram = ({ type }) => {
  if (type === 'shallow') {
    return (
      <div className="relative h-64 w-full flex items-end justify-center perspective-1000">
        {/* Ground level */}
        <div className="absolute top-1/2 left-0 w-full border-t-2 border-dashed border-olive-500/50 z-0 flex items-start">
          <span className="text-[10px] text-olive-400 font-mono ml-2 mt-1 uppercase tracking-widest">Ground Level (GL)</span>
        </div>
        
        {/* Soil */}
        <div className="absolute top-1/2 left-0 w-full h-1/2 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCI+PHBhdGggZD0iTTIwIDIwaDIwdjIwaC0yMHptLTIwIDIwaDIwdjIwaC0yMHptMjAtNDBoMjB2MjBoLTIwem0tMjAgMGgyMHYyMGgtMjB6IiBmaWxsPSJyZ2JhKDIxMiwgMTY1LCAxMTYsIDAuMDUpIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiLz48L3N2Zz4=')] bg-charcoal-900 border-t-4 border-t-[#8BA870] z-0 rounded-b-xl opacity-60"></div>

        {/* Column & Footing */}
        <motion.div 
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ type: "spring", stiffness: 200, damping: 20 }}
          className="relative z-10 flex flex-col items-center"
        >
          {/* Load Arrow */}
          <motion.div 
            animate={{ y: [0, 5, 0] }} 
            transition={{ repeat: Infinity, duration: 2 }}
            className="text-terracotta-500 mb-2 font-display font-bold text-sm flex flex-col items-center"
          >
            Load (P)
            <svg width="20" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M12 5v14M19 12l-7 7-7-7"/></svg>
          </motion.div>
          
          <div className="w-12 h-32 bg-cream shadow-inner border-x border-slate-300"></div>
          <div className="w-40 h-10 bg-cream shadow-inner border border-slate-300 flex items-center justify-center">
             <span className="text-[10px] font-mono text-slate-500">Area (A)</span>
          </div>
          
          {/* Stress Distribution Bulb */}
          <div className="absolute top-[170px] w-48 h-32 border border-terracotta-500/30 rounded-full flex items-center justify-center -z-10 animate-pulse">
            <div className="w-32 h-20 border border-terracotta-500/50 rounded-full flex items-center justify-center">
              <div className="w-16 h-10 border border-terracotta-500/80 rounded-full bg-terracotta-500/10"></div>
            </div>
          </div>
        </motion.div>
      </div>
    );
  }

  if (type === 'pile') {
    return (
      <div className="relative h-64 w-full flex items-start justify-center overflow-hidden perspective-1000">
        {/* Soil Layers */}
        <div className="absolute top-12 left-0 w-full h-24 bg-charcoal-900 border-t-4 border-[#3D3D3D] z-0 opacity-60 flex items-center justify-start pl-4">
          <span className="text-xs text-slate-500 font-mono">Weak Soil</span>
        </div>
        <div className="absolute top-36 left-0 w-full h-full bg-[#1c231c] border-t-4 border-[#8BA870] z-0 opacity-80 flex items-start pt-2 pl-4">
          <span className="text-xs text-olive-500 font-mono">Hard Stratum</span>
        </div>

        {/* Pile Cap & Load */}
        <motion.div 
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ type: "spring", stiffness: 200, damping: 20 }}
          className="relative z-10 flex flex-col items-center mt-4"
        >
          <div className="w-32 h-6 bg-cream border border-slate-300"></div>
          <div className="w-8 h-48 bg-gradient-to-b from-cream to-slate-400 shadow-inner flex flex-col items-center relative">
            {/* Friction arrows */}
            <div className="absolute top-1/3 -left-6 flex flex-col gap-4 text-river-400">
              <span className="text-[10px]">↑</span>
              <span className="text-[10px]">↑</span>
            </div>
            <div className="absolute top-1/3 -right-6 flex flex-col gap-4 text-river-400">
              <span className="text-[10px]">↑</span>
              <span className="text-[10px]">↑</span>
            </div>
          </div>
          
          {/* Point Bearing */}
          <div className="w-10 h-3 bg-terracotta-500 flex items-center justify-center rounded-b-lg"></div>
          <div className="mt-1 text-terracotta-500 text-[10px] font-bold">Q_p</div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="h-64 flex items-center justify-center bg-charcoal-900 rounded-xl">
      <span className="text-slate-500 text-sm">Diagram for {type}</span>
    </div>
  );
};

export default FoundationDiagram;
