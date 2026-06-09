import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Building2, CheckCircle2, XCircle } from 'lucide-react';
import { foundationData } from '../data/foundationData';
import FoundationDiagram from '../components/foundation/FoundationDiagram';

const Foundations = () => {
  const [activeTab, setActiveTab] = useState(foundationData[0].id);

  const activeFoundation = foundationData.find(f => f.id === activeTab);

  return (
    <div className="min-h-screen pt-24 pb-12">
      <div className="container-max px-4 md:px-8 mx-auto">
        
        {/* Header */}
        <div className="mb-12 text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full glass mb-6 text-terracotta-400">
            <Building2 size={32} />
          </div>
          <h1 className="text-4xl md:text-5xl font-display font-bold text-cream mb-4">Foundation Engineering</h1>
          <p className="text-slate-400 text-lg">
            A guide to selecting the right foundation type based on Indian soil profiles, bearing capacities, and geotechnical considerations.
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {foundationData.map((f) => (
            <button
              key={f.id}
              onClick={() => setActiveTab(f.id)}
              className={`px-8 py-4 rounded-xl font-display font-bold transition-all duration-300 ${
                activeTab === f.id
                  ? 'bg-terracotta-500 text-cream shadow-glow-terracotta translate-y--1'
                  : 'glass text-slate-400 hover:text-cream hover:bg-clay-800'
              }`}
            >
              {f.type}
            </button>
          ))}
        </div>

        {/* Content Area */}
        <motion.div 
          key={activeTab}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-8"
        >
          {/* Left Column: Visuals & Formulas */}
          <div className="space-y-8">
            <div className="glass p-6 rounded-2xl border-t-4 border-t-sand-400">
              <h3 className="text-sm font-semibold uppercase tracking-widest text-sand-300 mb-6">Cross Section Diagram</h3>
              <FoundationDiagram type={activeTab} />
            </div>

            <div className="glass-light p-8 rounded-2xl">
              <h3 className="text-xl font-display font-bold text-cream mb-6">Governing Formulas</h3>
              <div className="space-y-6">
                {activeFoundation.formulas.map((formula, idx) => (
                  <div key={idx} className="bg-charcoal-900 rounded-lg p-6 border border-clay-800">
                    <h4 className="text-sm text-terracotta-400 font-semibold mb-3">{formula.name}</h4>
                    {/* Render math as code block since KaTeX isn't installed */}
                    <div className="bg-charcoal-950 p-4 rounded text-center overflow-x-auto border border-clay-800 shadow-inner mb-3">
                      <code className="text-sand-300 font-mono text-lg whitespace-nowrap">{formula.equation}</code>
                    </div>
                    <p className="text-xs text-slate-500">{formula.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Information */}
          <div className="space-y-8">
            <div className="glass p-8 rounded-2xl">
              <h2 className="text-3xl font-display font-bold text-cream mb-4">{activeFoundation.type}</h2>
              <p className="text-slate-300 leading-relaxed mb-6">
                {activeFoundation.description}
              </p>
              <div className="inline-block px-4 py-2 bg-charcoal-900 rounded-lg text-sm text-sand-300 border border-clay-800 mb-8">
                <strong>Typical Depth:</strong> {activeFoundation.depth}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                <div>
                  <h4 className="flex items-center gap-2 text-olive-400 font-bold mb-4">
                    <CheckCircle2 size={20} /> Suitable For
                  </h4>
                  <ul className="space-y-3">
                    {activeFoundation.suitableSoils.map((soil, idx) => (
                      <li key={idx} className="text-sm text-slate-300 flex items-start gap-2">
                        <span className="text-olive-500 mt-1 shrink-0">•</span> {soil}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="flex items-center gap-2 text-terracotta-400 font-bold mb-4">
                    <XCircle size={20} /> Unsuitable For
                  </h4>
                  <ul className="space-y-3">
                    {activeFoundation.unsuitableSoils.map((soil, idx) => (
                      <li key={idx} className="text-sm text-slate-300 flex items-start gap-2">
                        <span className="text-terracotta-500 mt-1 shrink-0">•</span> {soil}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div className="glass-light p-8 rounded-2xl border-l-4 border-l-river-500">
              <h3 className="text-xl font-display font-bold text-cream mb-4">Engineering Advantages</h3>
              <ul className="space-y-4">
                {activeFoundation.advantages.map((adv, idx) => (
                  <li key={idx} className="flex gap-3 text-slate-300 bg-charcoal-900/50 p-4 rounded-xl border border-clay-800/50">
                    <span className="text-river-400 font-bold">{idx + 1}.</span> {adv}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>

      </div>
    </div>
  );
};

export default Foundations;
