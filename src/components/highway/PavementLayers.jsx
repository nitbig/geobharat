import React from 'react';
import { motion } from 'motion/react';

const PavementLayers = ({ type }) => {
  if (type === 'flexible') {
    return (
      <div className="relative w-full max-w-md mx-auto h-[400px] flex flex-col justify-end perspective-1000">
        <motion.div 
          className="w-full relative flex flex-col shadow-elevation-3 rounded-b-xl overflow-hidden"
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, staggerChildren: 0.1 }}
        >
          {/* Surface Course */}
          <motion.div 
            className="h-12 bg-charcoal-950 border-t-2 border-slate-600 flex items-center justify-center relative group"
            whileHover={{ scale: 1.02, zIndex: 10 }}
          >
            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0IiBoZWlnaHQ9IjQiPjxyZWN0IHdpZHRoPSI0IiBoZWlnaHQ9IjQiIGZpbGw9IiMzMzMiLz48cmVjdCB3aWR0aD0iMSIgaGVpZ2h0PSIxIiBmaWxsPSIjNzc3Ii8+PC9zdmc+')] opacity-40"></div>
            <span className="text-cream font-bold text-sm z-10 drop-shadow-md">Surface Course (Bituminous)</span>
            <div className="absolute right-4 text-xs text-slate-400 font-mono">40-50mm</div>
          </motion.div>
          
          {/* Base Course */}
          <motion.div 
            className="h-20 bg-charcoal-800 border-t border-slate-600 flex items-center justify-center relative group"
            whileHover={{ scale: 1.02, zIndex: 10 }}
          >
            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4IiBoZWlnaHQ9IjgiPjxjaXJjbGUgY3g9IjMiIGN5PSIzIiByPSIxIiBmaWxsPSIjNTU1Ii8+PGNpcmNsZSBjeD0iNiIgY3k9IjYiIHI9IjEiIGZpbGw9IiM0NDQiLz48L3N2Zz4=')] opacity-50"></div>
            <span className="text-sand-300 font-bold text-sm z-10 drop-shadow-md">Base Course (WMM)</span>
            <div className="absolute right-4 text-xs text-slate-400 font-mono">250mm</div>
          </motion.div>
          
          {/* Sub-base Course */}
          <motion.div 
            className="h-24 bg-[#4a3b2c] border-t border-slate-600 flex items-center justify-center relative group"
            whileHover={{ scale: 1.02, zIndex: 10 }}
          >
            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMiIgaGVpZ2h0PSIxMiI+PHBhdGggZD0iTTIgMmgydjJoLTJ6TTYgNmgydjJoLTJ6TTEwIDEwaDJ2MmgtMnoiIGZpbGw9IiMzZDJmMjQiLz48L3N2Zz4=')] opacity-60"></div>
            <span className="text-clay-200 font-bold text-sm z-10 drop-shadow-md">Sub-base (GSB)</span>
            <div className="absolute right-4 text-xs text-slate-400 font-mono">300mm</div>
          </motion.div>
          
          {/* Subgrade */}
          <motion.div 
            className="h-32 bg-[#3A2A1A] border-t-4 border-terracotta-500/50 flex flex-col items-center justify-center relative group pb-4"
            whileHover={{ scale: 1.02, zIndex: 10 }}
          >
            <span className="text-terracotta-400 font-display font-bold text-lg z-10 drop-shadow-md">Soil Subgrade</span>
            <span className="text-xs text-slate-400 mt-1">CBR Value dictates thickness above</span>
            
            {/* Stress distribution lines */}
            <svg className="absolute inset-0 w-full h-full opacity-30 pointer-events-none" viewBox="0 0 100 100" preserveAspectRatio="none">
              <path d="M50,0 L20,100" stroke="#C75B39" strokeWidth="1" strokeDasharray="4 4" fill="none"/>
              <path d="M50,0 L80,100" stroke="#C75B39" strokeWidth="1" strokeDasharray="4 4" fill="none"/>
            </svg>
          </motion.div>
        </motion.div>
        
        {/* Load visualization */}
        <motion.div 
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="absolute top-4 left-1/2 -translate-x-1/2 flex flex-col items-center"
        >
          <div className="w-16 h-8 bg-slate-400 rounded-t-lg border-2 border-slate-500 flex items-center justify-center">
             <span className="text-[10px] font-bold text-charcoal-950">WHEEL LOAD</span>
          </div>
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#C75B39" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2v16M19 11l-7 7-7-7"/></svg>
        </motion.div>
      </div>
    );
  }

  // Rigid Pavement
  return (
    <div className="relative w-full max-w-md mx-auto h-[400px] flex flex-col justify-end perspective-1000">
      <motion.div 
        className="w-full relative flex flex-col shadow-elevation-3 rounded-b-xl overflow-hidden"
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        {/* Concrete Slab */}
        <motion.div 
          className="h-28 bg-[#d4d4db] border-t-2 border-slate-400 flex flex-col items-center justify-center relative group"
          whileHover={{ scale: 1.02, zIndex: 10 }}
        >
          <div className="absolute inset-0 opacity-20 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4IiBoZWlnaHQ9IjgiPjxjaXJjbGUgY3g9IjIiIGN5PSIyIiByPSIxIiBmaWxsPSIjMDAwIi8+PC9zdmc+')]"></div>
          <span className="text-charcoal-950 font-bold text-sm z-10">PQC (Concrete Slab)</span>
          <span className="text-xs text-charcoal-800 mt-1 font-mono">Acts as a rigid beam</span>
          <div className="absolute right-4 text-xs text-charcoal-800 font-mono">250-300mm</div>
        </motion.div>
        
        {/* DLC */}
        <motion.div 
          className="h-16 bg-[#b0b0b8] border-t border-slate-500 flex items-center justify-center relative group"
          whileHover={{ scale: 1.02, zIndex: 10 }}
        >
          <span className="text-charcoal-900 font-bold text-sm z-10">Dry Lean Concrete (DLC)</span>
          <div className="absolute right-4 text-xs text-charcoal-800 font-mono">150mm</div>
        </motion.div>
        
        {/* Subgrade */}
        <motion.div 
          className="h-32 bg-[#3A2A1A] border-t-2 border-olive-500 flex flex-col items-center justify-center relative group pb-4"
          whileHover={{ scale: 1.02, zIndex: 10 }}
        >
          <span className="text-olive-400 font-display font-bold text-lg z-10 drop-shadow-md">Prepared Subgrade</span>
          <span className="text-xs text-slate-400 mt-1">Stresses on subgrade are very low</span>
        </motion.div>
      </motion.div>

      <motion.div 
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 1.5 }}
        className="absolute top-16 left-1/2 -translate-x-1/2 flex flex-col items-center"
      >
        <div className="w-16 h-8 bg-slate-400 rounded-t-lg border-2 border-slate-500"></div>
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#556B2F" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2v16M19 11l-7 7-7-7"/></svg>
      </motion.div>
    </div>
  );
};

export default PavementLayers;
