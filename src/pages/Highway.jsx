import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Truck, Layers as LayersIcon, AlertTriangle, ArrowDownToLine } from 'lucide-react';
import PavementLayers from '../components/highway/PavementLayers';
import FailureAnimations from '../components/highway/FailureAnimations';

const Highway = () => {
  const [pavementType, setPavementType] = useState('flexible');

  return (
    <div className="min-h-screen pt-24 pb-12">
      <div className="container-max px-4 md:px-8 mx-auto">
        
        {/* Header */}
        <div className="mb-12 text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full glass mb-6 text-river-400">
            <Truck size={32} />
          </div>
          <h1 className="text-4xl md:text-5xl font-display font-bold text-cream mb-4">Highway Engineering</h1>
          <p className="text-slate-400 text-lg">
            Understand how soil subgrade strength (CBR) dictates pavement design and the mechanisms behind road failures.
          </p>
        </div>

        {/* Top Stats / CBR Info */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="glass-light p-6 rounded-2xl border-l-4 border-l-olive-500">
            <h4 className="text-sm font-semibold uppercase tracking-widest text-slate-400 mb-2">High CBR (&gt;10%)</h4>
            <p className="text-2xl font-display font-bold text-cream mb-1">Excellent Subgrade</p>
            <p className="text-sm text-slate-300">Requires thinner pavement layers. E.g., Compacted Laterite, Gravelly Red Soil.</p>
          </div>
          <div className="glass-light p-6 rounded-2xl border-l-4 border-l-sand-400">
            <h4 className="text-sm font-semibold uppercase tracking-widest text-slate-400 mb-2">Medium CBR (5-10%)</h4>
            <p className="text-2xl font-display font-bold text-cream mb-1">Fair Subgrade</p>
            <p className="text-sm text-slate-300">Standard pavement design applies. E.g., Alluvial Soil, Sandy Loams.</p>
          </div>
          <div className="glass-light p-6 rounded-2xl border-l-4 border-l-terracotta-500">
            <h4 className="text-sm font-semibold uppercase tracking-widest text-slate-400 mb-2">Low CBR {"(<3%)"}</h4>
            <p className="text-2xl font-display font-bold text-cream mb-1">Poor Subgrade</p>
            <p className="text-sm text-slate-300">Needs stabilization or very thick pavement. E.g., Black Cotton, Peaty Soil.</p>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          
          {/* Pavement Design Interactive Viewer */}
          <div className="glass p-8 rounded-2xl">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-2xl font-display font-bold text-cream flex items-center gap-2">
                <LayersIcon className="text-river-400" /> Pavement Design
              </h3>
              
              {/* Type Switcher */}
              <div className="flex bg-charcoal-900 rounded-lg p-1 border border-clay-800">
                <button
                  onClick={() => setPavementType('flexible')}
                  className={`px-4 py-1.5 rounded-md text-sm font-medium transition-colors ${pavementType === 'flexible' ? 'bg-terracotta-500 text-cream' : 'text-slate-400 hover:text-cream'}`}
                >
                  Flexible
                </button>
                <button
                  onClick={() => setPavementType('rigid')}
                  className={`px-4 py-1.5 rounded-md text-sm font-medium transition-colors ${pavementType === 'rigid' ? 'bg-terracotta-500 text-cream' : 'text-slate-400 hover:text-cream'}`}
                >
                  Rigid
                </button>
              </div>
            </div>

            <div className="bg-charcoal-900/50 rounded-xl p-4 border border-clay-800 mb-6 flex justify-center">
              <PavementLayers type={pavementType} />
            </div>
            
            <div>
              <h4 className="font-bold text-sand-300 mb-2">
                {pavementType === 'flexible' ? 'Flexible Pavement (Bituminous)' : 'Rigid Pavement (Concrete)'}
              </h4>
              <p className="text-sm text-slate-300 leading-relaxed">
                {pavementType === 'flexible' 
                  ? 'Transfers wheel loads to the subgrade through grain-to-grain contact of aggregate. The load is distributed over a wider area as it moves down through the layers. Very sensitive to weak subgrades.' 
                  : 'Distributes loads over a wide area of subgrade because of the high rigidity and high modulus of elasticity of the concrete slab. Less dependent on subgrade strength than flexible pavements.'}
              </p>
            </div>
          </div>

          {/* Failure & Solutions */}
          <div className="space-y-8">
            
            <div className="glass-light p-8 rounded-2xl border-t-4 border-t-terracotta-500">
              <h3 className="text-2xl font-display font-bold text-cream mb-6 flex items-center gap-2">
                <AlertTriangle className="text-terracotta-500" /> Failure Mechanisms
              </h3>
              <FailureAnimations />
            </div>

            <div className="glass-light p-8 rounded-2xl border-t-4 border-t-olive-500">
              <h3 className="text-2xl font-display font-bold text-cream mb-6 flex items-center gap-2">
                <ArrowDownToLine className="text-olive-400" /> Subgrade Improvement
              </h3>
              <div className="grid gap-4">
                <div className="bg-charcoal-900 rounded-xl p-4 border border-clay-800 flex gap-4 items-start">
                  <div className="w-8 h-8 rounded-full bg-olive-500/20 text-olive-400 flex items-center justify-center font-bold text-sm shrink-0">1</div>
                  <div>
                    <h5 className="font-bold text-cream text-sm mb-1">Mechanical Stabilization</h5>
                    <p className="text-xs text-slate-400">Blending different soils or aggregates to achieve desired gradation and compaction.</p>
                  </div>
                </div>
                <div className="bg-charcoal-900 rounded-xl p-4 border border-clay-800 flex gap-4 items-start">
                  <div className="w-8 h-8 rounded-full bg-river-500/20 text-river-400 flex items-center justify-center font-bold text-sm shrink-0">2</div>
                  <div>
                    <h5 className="font-bold text-cream text-sm mb-1">Chemical Stabilization</h5>
                    <p className="text-xs text-slate-400">Using Cement, Lime, or Fly-ash to bind soil particles. Excellent for clayey soils.</p>
                  </div>
                </div>
                <div className="bg-charcoal-900 rounded-xl p-4 border border-clay-800 flex gap-4 items-start">
                  <div className="w-8 h-8 rounded-full bg-terracotta-500/20 text-terracotta-400 flex items-center justify-center font-bold text-sm shrink-0">3</div>
                  <div>
                    <h5 className="font-bold text-cream text-sm mb-1">Geosynthetics</h5>
                    <p className="text-xs text-slate-400">Using geogrids or geotextiles between subgrade and base to prevent intermixing and add tensile strength.</p>
                  </div>
                </div>
              </div>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
};

export default Highway;
