import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Play } from 'lucide-react';

const AtterbergLimits = () => {
  const [moisture, setMoisture] = useState(40);
  const [blows, setBlows] = useState(0);
  const [isTesting, setIsTesting] = useState(false);
  const [testComplete, setTestComplete] = useState(false);

  // Mock relationship: N = 10^( (w - 45) / -12 ) (roughly, for LL=45)
  // Inverse: w = 45 - 12 * log10(N)
  const getRequiredBlows = (w) => {
    // If moisture is < 25, it takes too many blows (plastic state)
    if (w < 25) return 99;
    // Base LL is 45% (takes exactly 25 blows)
    const required = Math.pow(10, (w - 45) / -12);
    return Math.max(1, Math.round(required));
  };

  const handleTest = () => {
    if(isTesting) return;
    setIsTesting(true);
    setBlows(0);
    setTestComplete(false);
    
    const required = getRequiredBlows(moisture);
    let count = 0;
    
    const interval = setInterval(() => {
      count++;
      setBlows(count);
      
      if(count >= required || count >= 50) {
        clearInterval(interval);
        setIsTesting(false);
        setTestComplete(true);
      }
    }, 100);
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      {/* Simulation Apparatus */}
      <div className="lab-apparatus flex flex-col items-center">
        <h4 className="text-sand-300 font-bold mb-6">Casagrande Liquid Limit Device</h4>
        
        {/* Device SVG */}
        <div className="relative w-64 h-48 mb-8 flex items-center justify-center perspective-1000">
          
          {/* Base */}
          <div className="absolute bottom-4 w-48 h-8 bg-[#1a1a1a] rounded shadow-xl border-b-4 border-[#000]"></div>
          
          {/* Cup Assembly */}
          <motion.div 
            className="absolute bottom-12 w-32 h-16 origin-bottom-right"
            animate={isTesting ? { rotateZ: [0, -15, 0] } : { rotateZ: 0 }}
            transition={{ repeat: Infinity, duration: 0.1 }}
          >
            {/* Cup */}
            <div className="w-full h-full bg-[#c0c0c0] rounded-b-full border-2 border-[#999] shadow-inner relative overflow-hidden">
              {/* Soil Paste */}
              <div className="absolute bottom-0 w-full bg-[#5C4033] h-12 rounded-b-full transition-all duration-300">
                {/* Groove */}
                <motion.div 
                  className="absolute bottom-0 left-1/2 -translate-x-1/2 bg-[#c0c0c0] h-full"
                  initial={{ width: '8px' }}
                  animate={{ width: testComplete ? '0px' : '8px' }}
                  transition={{ duration: testComplete ? 0.5 : 0 }}
                ></motion.div>
              </div>
            </div>
          </motion.div>

          {/* Crank */}
          <motion.div 
            className="absolute right-8 top-16 w-8 h-16 origin-bottom border-l-4 border-[#666]"
            animate={isTesting ? { rotateZ: 360 } : { rotateZ: 0 }}
            transition={{ repeat: Infinity, duration: 0.1, ease: "linear" }}
          >
            <div className="w-4 h-4 bg-[#333] rounded-full absolute -top-2 -left-2"></div>
          </motion.div>

        </div>

        {/* Controls */}
        <div className="w-full max-w-xs space-y-6">
          <div>
            <div className="flex justify-between text-xs text-slate-400 mb-2">
              <span>Moisture Content (%)</span>
              <span className="text-cream">{moisture}%</span>
            </div>
            <input 
              type="range" 
              min="20" max="70" step="1"
              value={moisture}
              onChange={(e) => { setMoisture(Number(e.target.value)); setTestComplete(false); setBlows(0); }}
              disabled={isTesting}
              className="w-full h-2 bg-charcoal-900 rounded-lg appearance-none cursor-pointer accent-river-500 disabled:opacity-50"
            />
          </div>

          <div className="flex justify-between items-center bg-charcoal-900 p-3 rounded-lg border border-clay-800">
            <span className="text-sm text-slate-400">Blows required to close groove:</span>
            <span className="font-mono font-bold text-river-400 text-xl">{blows}</span>
          </div>

          <button 
            onClick={handleTest}
            disabled={isTesting}
            className="w-full flex items-center justify-center gap-2 bg-river-500 hover:bg-river-600 disabled:bg-charcoal-800 text-cream py-3 rounded-lg font-bold transition-colors shadow-glow-river"
          >
            <Play size={18}/> Turn Crank
          </button>
        </div>
      </div>

      {/* Info Panel */}
      <div className="glass-light p-6 rounded-2xl flex flex-col justify-center space-y-6">
        <div>
          <h3 className="text-2xl font-display font-bold text-cream mb-2">Liquid Limit (LL)</h3>
          <p className="text-slate-300 text-sm leading-relaxed">
            The liquid limit is the moisture content at which soil transitions from a plastic state to a liquid state. It is defined as the moisture content at which a standard groove closes for 1/2 inch after exactly 25 blows in the Casagrande apparatus.
          </p>
        </div>

        <div className="bg-charcoal-900 p-4 rounded-xl border border-clay-800">
          <h4 className="text-xs font-semibold uppercase tracking-widest text-sand-300 mb-3">Test Status</h4>
          
          {!testComplete && blows === 0 && (
            <p className="text-slate-400 text-sm">Adjust moisture and start the test.</p>
          )}
          
          {isTesting && (
            <p className="text-river-400 text-sm animate-pulse flex items-center gap-2">
              Turning crank... counting blows...
            </p>
          )}

          {testComplete && (
            <div>
              {blows === 25 ? (
                <div className="text-olive-400 font-bold mb-2">Groove closed exactly at 25 blows!</div>
              ) : blows > 49 ? (
                <div className="text-terracotta-400 font-bold mb-2">Soil is too dry (Plastic State). Groove didn't close.</div>
              ) : (
                <div className="text-sand-300 font-bold mb-2">Groove closed at {blows} blows.</div>
              )}
              
              <div className="text-sm text-slate-300">
                {blows === 25 ? (
                  <span>The Liquid Limit of this sample is <strong>{moisture}%</strong>.</span>
                ) : blows > 25 ? (
                  <span>Add more water. We need it to close at exactly 25 blows.</span>
                ) : (
                  <span>Too much water. We need it to close at exactly 25 blows.</span>
                )}
              </div>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

export default AtterbergLimits;
