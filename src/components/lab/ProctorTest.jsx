import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Play, RotateCcw } from 'lucide-react';

const ProctorTest = () => {
  const [moisture, setMoisture] = useState(5);
  const [blows, setBlows] = useState(0);
  const [isCompacting, setIsCompacting] = useState(false);
  const [dataPoints, setDataPoints] = useState([]);

  // Mock standard proctor curve (parabola)
  // Max Dry Density (MDD) = 1.85 g/cc at Optimum Moisture Content (OMC) = 15%
  const calculateDensity = (w) => {
    return -0.005 * Math.pow(w - 15, 2) + 1.85;
  };

  const handleCompact = () => {
    if(isCompacting || blows >= 25) return;
    
    setIsCompacting(true);
    let count = blows;
    const interval = setInterval(() => {
      count += 5;
      setBlows(count);
      if(count >= 25) {
        clearInterval(interval);
        setIsCompacting(false);
        const density = calculateDensity(moisture);
        setDataPoints(prev => [...prev, { w: moisture, yd: density.toFixed(2) }].sort((a,b) => a.w - b.w));
      }
    }, 200);
  };

  const reset = () => {
    setBlows(0);
    setMoisture(5);
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      {/* Simulation Apparatus */}
      <div className="lab-apparatus flex flex-col items-center">
        <h4 className="text-sand-300 font-bold mb-6">Standard Proctor Test Apparatus</h4>
        
        {/* Mold and Rammer */}
        <div className="relative h-64 w-48 flex flex-col items-center justify-end mb-8">
          {/* Rammer */}
          <motion.div 
            className="w-4 h-48 bg-slate-300 absolute z-10 bottom-24 rounded-t-sm flex flex-col items-center justify-end pb-2"
            animate={isCompacting ? { y: [0, -60, 0] } : { y: 0 }}
            transition={{ repeat: Infinity, duration: 0.4 }}
          >
            <div className="w-12 h-6 bg-slate-500 rounded-sm"></div>
          </motion.div>
          
          {/* Mold */}
          <div className="w-32 h-32 bg-charcoal-900 border-4 border-slate-600 rounded-sm relative z-20 overflow-hidden flex items-end">
            {/* Soil inside mold */}
            <motion.div 
              className="w-full bg-[#5C4033] origin-bottom"
              animate={{ height: `${20 + (blows/25)*60}%` }}
              transition={{ duration: 0.2 }}
            ></motion.div>
          </div>
        </div>

        {/* Controls */}
        <div className="w-full max-w-xs space-y-6">
          <div>
            <div className="flex justify-between text-xs text-slate-400 mb-2">
              <span>Moisture (%)</span>
              <span className="text-cream">{moisture}%</span>
            </div>
            <input 
              type="range" 
              min="5" max="25" step="2"
              value={moisture}
              onChange={(e) => { setMoisture(Number(e.target.value)); setBlows(0); }}
              disabled={isCompacting || blows === 25}
              className="w-full h-2 bg-charcoal-900 rounded-lg appearance-none cursor-pointer accent-terracotta-500 disabled:opacity-50"
            />
          </div>

          <div className="flex justify-between items-center bg-charcoal-900 p-3 rounded-lg border border-clay-800">
            <span className="text-sm text-slate-400">Blows:</span>
            <span className="font-mono font-bold text-terracotta-400 text-xl">{blows} / 25</span>
          </div>

          <div className="flex gap-2">
            <button 
              onClick={handleCompact}
              disabled={isCompacting || blows === 25}
              className="flex-1 flex items-center justify-center gap-2 bg-terracotta-500 hover:bg-terracotta-600 disabled:bg-charcoal-800 text-cream py-2 rounded-lg font-bold transition-colors"
            >
              <Play size={16}/> Compact
            </button>
            <button 
              onClick={reset}
              disabled={isCompacting}
              className="px-4 bg-charcoal-800 hover:bg-charcoal-700 text-cream py-2 rounded-lg transition-colors"
            >
              <RotateCcw size={16}/>
            </button>
          </div>
        </div>
      </div>

      {/* Results Chart */}
      <div className="glass-light p-6 rounded-2xl flex flex-col">
        <h4 className="text-cream font-bold mb-4">Compaction Curve</h4>
        <p className="text-xs text-slate-400 mb-6">Run tests at different moisture contents to plot the curve and find Optimum Moisture Content (OMC).</p>
        
        {/* Simple SVG Chart instead of Recharts for quick render */}
        <div className="flex-1 bg-charcoal-950 rounded-xl border border-clay-800 p-4 relative min-h-[250px]">
          {/* Y Axis labels */}
          <div className="absolute left-2 top-4 bottom-8 flex flex-col justify-between text-[10px] text-slate-500">
            <span>2.0</span>
            <span>1.8</span>
            <span>1.6</span>
            <span>1.4</span>
          </div>
          {/* X Axis labels */}
          <div className="absolute left-10 right-4 bottom-2 flex justify-between text-[10px] text-slate-500">
            <span>5%</span>
            <span>10%</span>
            <span>15%</span>
            <span>20%</span>
            <span>25%</span>
          </div>
          
          {/* Plot Area */}
          <div className="absolute left-10 top-4 bottom-8 right-4 border-l border-b border-slate-700">
            {/* Draw curve if we have enough points */}
            {dataPoints.length > 1 && (
              <svg className="absolute inset-0 w-full h-full pointer-events-none" preserveAspectRatio="none">
                <polyline 
                  points={dataPoints.map((pt, i) => {
                    // scale x: 5 to 25 -> 0 to 100%
                    const x = ((pt.w - 5) / 20) * 100;
                    // scale y: 1.4 to 2.0 -> 100% to 0% (inverted)
                    const y = 100 - ((pt.yd - 1.4) / 0.6) * 100;
                    return `${x}%,${y}%`;
                  }).join(' ')}
                  fill="none"
                  stroke="#C75B39"
                  strokeWidth="2"
                  strokeLinejoin="round"
                />
              </svg>
            )}
            
            {/* Data Points */}
            {dataPoints.map((pt, i) => {
              const left = `${((pt.w - 5) / 20) * 100}%`;
              const bottom = `${((pt.yd - 1.4) / 0.6) * 100}%`;
              return (
                <div 
                  key={i} 
                  className="absolute w-3 h-3 bg-river-500 rounded-full transform -translate-x-1.5 translate-y-1.5 shadow-glow-river group cursor-pointer"
                  style={{ left, bottom }}
                >
                  <div className="absolute bottom-full mb-1 left-1/2 -translate-x-1/2 bg-charcoal-900 text-[10px] px-2 py-1 rounded hidden group-hover:block whitespace-nowrap z-10 border border-clay-800">
                    w: {pt.w}%, γd: {pt.yd}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
        
        {/* Readings Table */}
        <div className="mt-4 grid grid-cols-2 gap-4">
          <div className="bg-charcoal-900 p-3 rounded-lg border border-clay-800 text-center">
            <div className="text-xs text-slate-400">MDD (Max Dry Density)</div>
            <div className="text-lg font-bold text-terracotta-400">
              {dataPoints.length > 0 ? Math.max(...dataPoints.map(p => p.yd)) : '-'} g/cc
            </div>
          </div>
          <div className="bg-charcoal-900 p-3 rounded-lg border border-clay-800 text-center">
            <div className="text-xs text-slate-400">OMC (Optimum Moisture)</div>
            <div className="text-lg font-bold text-river-400">
              {dataPoints.length > 0 ? dataPoints.find(p => p.yd == Math.max(...dataPoints.map(dp => dp.yd))).w : '-'} %
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default ProctorTest;
