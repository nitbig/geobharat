import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { BookOpen, MapPin, AlertTriangle, ShieldCheck, Tag } from 'lucide-react';
import { caseStudies } from '../data/caseStudies';

const CaseStudies = () => {
  const [selectedId, setSelectedId] = useState(caseStudies[0].id);
  const activeStudy = caseStudies.find(cs => cs.id === selectedId);

  return (
    <div className="min-h-screen pt-24 pb-12">
      <div className="container-max px-4 md:px-8 mx-auto">
        
        {/* Header */}
        <div className="mb-12 text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full glass mb-6 text-terracotta-400">
            <BookOpen size={32} />
          </div>
          <h1 className="text-4xl md:text-5xl font-display font-bold text-cream mb-4">Engineering Case Studies</h1>
          <p className="text-slate-400 text-lg">
            Real-world geotechnical failures and the engineering solutions implemented to overcome them.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* List of Cases */}
          <div className="lg:col-span-1 space-y-4">
            <h3 className="text-sm font-semibold uppercase tracking-widest text-sand-300 mb-4 px-2">Documented Incidents</h3>
            {caseStudies.map((study) => (
              <button
                key={study.id}
                onClick={() => setSelectedId(study.id)}
                className={`w-full text-left p-5 rounded-2xl transition-all duration-300 border ${
                  selectedId === study.id 
                    ? 'bg-charcoal-900 border-terracotta-500/50 shadow-glow-terracotta' 
                    : 'glass-light border-clay-800/50 hover:bg-clay-800/30'
                }`}
              >
                <h4 className={`font-display font-bold text-lg mb-2 ${selectedId === study.id ? 'text-cream' : 'text-slate-300'}`}>
                  {study.title}
                </h4>
                <div className="flex items-center gap-2 text-xs text-slate-500 font-medium">
                  <MapPin size={14} /> {study.location}
                </div>
              </button>
            ))}
          </div>

          {/* Details Panel */}
          <div className="lg:col-span-2">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeStudy.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="glass p-8 rounded-3xl border-t-4 border-t-terracotta-500 h-full flex flex-col"
              >
                {/* Header Info */}
                <div className="mb-8 border-b border-clay-800/50 pb-6">
                  <div className="flex flex-wrap gap-2 mb-4">
                    {activeStudy.tags.map(tag => (
                      <span key={tag} className="inline-flex items-center gap-1 px-3 py-1 bg-charcoal-900 border border-clay-700 rounded-full text-xs font-semibold text-sand-300">
                        <Tag size={12} /> {tag}
                      </span>
                    ))}
                  </div>
                  <h2 className="text-3xl md:text-4xl font-display font-bold text-cream mb-4">{activeStudy.title}</h2>
                  <div className="flex flex-col sm:flex-row gap-4 sm:gap-8 text-sm text-slate-400">
                    <span className="flex items-center gap-2"><MapPin size={16} className="text-terracotta-400"/> {activeStudy.location}</span>
                    <span className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-olive-500"></div> {activeStudy.soilType}</span>
                  </div>
                </div>

                {/* Content */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 flex-grow">
                  
                  {/* Problem */}
                  <div className="space-y-6">
                    <div className="bg-charcoal-900/50 p-6 rounded-2xl border-l-4 border-l-terracotta-500">
                      <h4 className="flex items-center gap-2 font-bold text-terracotta-400 mb-3 text-lg">
                        <AlertTriangle size={20} /> The Problem
                      </h4>
                      <p className="text-slate-300 leading-relaxed text-sm">
                        {activeStudy.issue}
                      </p>
                    </div>

                    <div>
                      <h4 className="font-bold text-cream mb-2 text-sm uppercase tracking-wider">Consequences</h4>
                      <p className="text-slate-400 text-sm leading-relaxed">
                        {activeStudy.consequences}
                      </p>
                    </div>
                  </div>

                  {/* Solution */}
                  <div className="space-y-6 flex flex-col">
                    <div className="bg-charcoal-900/50 p-6 rounded-2xl border-l-4 border-l-olive-500 flex-grow">
                      <h4 className="flex items-center gap-2 font-bold text-olive-400 mb-3 text-lg">
                        <ShieldCheck size={20} /> Engineering Solution
                      </h4>
                      <p className="text-slate-300 leading-relaxed text-sm">
                        {activeStudy.solution}
                      </p>
                    </div>
                    
                    {/* Placeholder for an image or diagram */}
                    <div className="h-40 bg-charcoal-950 rounded-xl border border-clay-800 flex items-center justify-center overflow-hidden group relative">
                       <div className="absolute inset-0 opacity-20 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4IiBoZWlnaHQ9IjgiPjxjaXJjbGUgY3g9IjIiIGN5PSIyIiByPSIxIiBmaWxsPSIjZmZmIi8+PC9zdmc+')]"></div>
                       <span className="text-slate-600 font-mono text-xs z-10 flex flex-col items-center">
                         <BookOpen size={24} className="mb-2 opacity-50" />
                         Figure: {activeStudy.imagePlaceholder}.jpg
                       </span>
                    </div>
                  </div>

                </div>

              </motion.div>
            </AnimatePresence>
          </div>

        </div>

      </div>
    </div>
  );
};

export default CaseStudies;
