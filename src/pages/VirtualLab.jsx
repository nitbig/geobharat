import React, { useState } from 'react';
import { Beaker, Activity, Droplets } from 'lucide-react';
import ProctorTest from '../components/lab/ProctorTest';
import AtterbergLimits from '../components/lab/AtterbergLimits';

const VirtualLab = () => {
  const [activeTest, setActiveTest] = useState('proctor');

  return (
    <div className="min-h-screen pt-24 pb-12">
      <div className="container-max px-4 md:px-8 mx-auto">
        
        {/* Header */}
        <div className="mb-12 text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full glass mb-6 text-sand-300">
            <Beaker size={32} />
          </div>
          <h1 className="text-4xl md:text-5xl font-display font-bold text-cream mb-4">Virtual Geotechnical Lab</h1>
          <p className="text-slate-400 text-lg">
            Perform standard soil mechanics tests interactively to understand the fundamental principles behind soil properties.
          </p>
        </div>

        {/* Lab Navigation */}
        <div className="flex flex-wrap gap-4 mb-12 justify-center">
          <button 
            onClick={() => setActiveTest('proctor')}
            className={`flex items-center gap-2 px-6 py-3 rounded-xl font-bold transition-all ${activeTest === 'proctor' ? 'bg-terracotta-500 text-cream shadow-glow-terracotta' : 'glass text-slate-400 hover:text-cream'}`}
          >
            <Activity size={18} /> Standard Proctor Test
          </button>
          <button 
            onClick={() => setActiveTest('atterberg')}
            className={`flex items-center gap-2 px-6 py-3 rounded-xl font-bold transition-all ${activeTest === 'atterberg' ? 'bg-river-500 text-cream shadow-glow-river' : 'glass text-slate-400 hover:text-cream'}`}
          >
            <Droplets size={18} /> Atterberg Limits (Liquid Limit)
          </button>
        </div>

        {/* Interactive Lab Bench */}
        <div className="glass p-8 rounded-3xl border border-clay-800 shadow-elevation-3">
          
          <div className="flex items-center justify-between mb-8 border-b border-clay-800/50 pb-4">
            <h2 className="text-2xl font-display font-bold text-cream">
              {activeTest === 'proctor' ? 'Compaction Characteristics' : 'Consistency Limits'}
            </h2>
            <div className="px-3 py-1 bg-charcoal-900 rounded text-xs font-mono text-sand-300 border border-clay-800">
              SIMULATION ACTIVE
            </div>
          </div>

          <div className="min-h-[500px]">
            {activeTest === 'proctor' && <ProctorTest />}
            {activeTest === 'atterberg' && <AtterbergLimits />}
          </div>

        </div>

      </div>
    </div>
  );
};

export default VirtualLab;
