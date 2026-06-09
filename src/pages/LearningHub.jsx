import React from 'react';
import { BookMarked, GraduationCap, Video, FileText } from 'lucide-react';
import Quiz from '../components/quiz/Quiz';

const LearningHub = () => {
  return (
    <div className="min-h-screen pt-24 pb-12">
      <div className="container-max px-4 md:px-8 mx-auto">
        
        {/* Header */}
        <div className="mb-12 text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full glass mb-6 text-terracotta-400">
            <GraduationCap size={32} />
          </div>
          <h1 className="text-4xl md:text-5xl font-display font-bold text-cream mb-4">Learning Hub</h1>
          <p className="text-slate-400 text-lg">
            Test your knowledge and access comprehensive resources on Indian geotechnical engineering.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Main Content - Quiz */}
          <div className="lg:col-span-8">
            <Quiz />
          </div>

          {/* Sidebar - Resources */}
          <div className="lg:col-span-4 space-y-6">
            
            <div className="glass p-6 rounded-2xl">
              <h3 className="font-display font-bold text-cream mb-4 flex items-center gap-2">
                <BookMarked className="text-sand-400" size={20} /> Essential Reading
              </h3>
              <ul className="space-y-3">
                <li>
                  <a href="#" className="group flex items-start gap-3 p-3 rounded-lg bg-charcoal-900/50 hover:bg-charcoal-800 transition-colors border border-clay-800">
                    <FileText size={16} className="text-slate-500 mt-0.5 group-hover:text-sand-300" />
                    <div>
                      <h5 className="text-sm font-bold text-slate-300 group-hover:text-cream">IS: 1498 (1970)</h5>
                      <p className="text-xs text-slate-500">Classification and Identification of Soils for General Engineering Purposes</p>
                    </div>
                  </a>
                </li>
                <li>
                  <a href="#" className="group flex items-start gap-3 p-3 rounded-lg bg-charcoal-900/50 hover:bg-charcoal-800 transition-colors border border-clay-800">
                    <FileText size={16} className="text-slate-500 mt-0.5 group-hover:text-sand-300" />
                    <div>
                      <h5 className="text-sm font-bold text-slate-300 group-hover:text-cream">IS: 2720 Series</h5>
                      <p className="text-xs text-slate-500">Methods of Test for Soils (Lab Manual)</p>
                    </div>
                  </a>
                </li>
                <li>
                  <a href="#" className="group flex items-start gap-3 p-3 rounded-lg bg-charcoal-900/50 hover:bg-charcoal-800 transition-colors border border-clay-800">
                    <FileText size={16} className="text-slate-500 mt-0.5 group-hover:text-sand-300" />
                    <div>
                      <h5 className="text-sm font-bold text-slate-300 group-hover:text-cream">IRC: 37 (2018)</h5>
                      <p className="text-xs text-slate-500">Guidelines for the Design of Flexible Pavements</p>
                    </div>
                  </a>
                </li>
              </ul>
            </div>

            <div className="glass-light p-6 rounded-2xl border-l-4 border-l-river-500">
              <h3 className="font-display font-bold text-cream mb-4 flex items-center gap-2">
                <Video className="text-river-400" size={20} /> Video Lectures
              </h3>
              <div className="space-y-4">
                <div className="relative h-32 bg-charcoal-950 rounded-lg overflow-hidden border border-clay-800 group cursor-pointer flex items-center justify-center">
                   <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4IiBoZWlnaHQ9IjgiPjxjaXJjbGUgY3g9IjIiIGN5PSIyIiByPSIxIiBmaWxsPSIjMzMzIi8+PC9zdmc+')] opacity-50"></div>
                   <div className="w-10 h-10 rounded-full bg-red-600 flex items-center justify-center z-10 shadow-lg group-hover:scale-110 transition-transform">
                     <div className="w-0 h-0 border-t-4 border-t-transparent border-l-6 border-l-white border-b-4 border-b-transparent ml-1"></div>
                   </div>
                   <div className="absolute bottom-2 left-2 right-2 text-xs font-bold text-white z-10 truncate drop-shadow-md">NPTEL: Foundation Engineering</div>
                </div>
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
};

export default LearningHub;
