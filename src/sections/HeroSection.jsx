import React from 'react';
import { motion } from 'motion/react';
import { Map, Layers, BookOpen, AlertTriangle } from 'lucide-react';
import { Link } from 'react-router-dom';

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-b from-charcoal-950 via-midnight-900 to-charcoal-900 pt-20">
      
      {/* Background Elements */}
      <div className="absolute inset-0 bg-blueprint opacity-20 pointer-events-none"></div>
      
      {/* Animated Contours */}
      <div className="absolute inset-0 opacity-10 pointer-events-none animate-contour">
        <svg viewBox="0 0 800 600" className="w-full h-full object-cover">
          <path d="M100,300 Q200,100 400,250 T700,200" fill="none" stroke="#D4A574" strokeWidth="2" />
          <path d="M50,400 Q250,200 450,350 T750,300" fill="none" stroke="#D4A574" strokeWidth="1" />
          <path d="M0,500 Q300,300 500,450 T800,400" fill="none" stroke="#D4A574" strokeWidth="0.5" />
        </svg>
      </div>

      <div className="container-max px-4 md:px-8 mx-auto relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        
        {/* Left Content */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-block px-4 py-1.5 rounded-full glass mb-6 border-terracotta-500/30 border">
            <span className="text-sand-300 text-sm font-semibold tracking-wider uppercase flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-terracotta-500 animate-pulse-glow"></span>
              Geotechnical Platform
            </span>
          </div>
          
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-display font-bold text-cream leading-tight mb-6">
            Major <span className="text-gradient-earth">Soil Deposits</span><br />
            of India
          </h1>
          
          <p className="text-lg text-slate-400 mb-10 max-w-xl leading-relaxed">
            Explore Indian soils through the lens of Civil & Geotechnical Engineering. Understand foundation safety, highway design, and construction suitability across diverse terrains.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <Link to="/map" className="btn-primary">
              <Map size={20} />
              Explore Soil Map
            </Link>
            <Link to="/quiz" className="btn-secondary">
              <BookOpen size={20} />
              Start Learning
            </Link>
          </div>
        </motion.div>

        {/* Right Content - Stats/Cards Grid */}
        <motion.div 
          className="grid grid-cols-1 sm:grid-cols-2 gap-4"
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="glass-light p-6 rounded-2xl hover-lift border-t-4 border-t-river-500">
            <Layers className="text-river-400 mb-4" size={32} />
            <h3 className="text-3xl font-display font-bold text-cream mb-2">8+</h3>
            <p className="text-sm text-slate-400">Major soil groups dictating infrastructure design across India.</p>
          </div>
          
          <div className="glass-light p-6 rounded-2xl hover-lift border-t-4 border-t-olive-500 sm:translate-y-8">
            <Map className="text-olive-400 mb-4" size={32} />
            <h3 className="text-xl font-display font-bold text-cream mb-2 mt-2">Foundation Safety</h3>
            <p className="text-sm text-slate-400">Depends completely on understanding bearing capacity and settlement behavior.</p>
          </div>
          
          <div className="glass-light p-6 rounded-2xl hover-lift border-t-4 border-t-terracotta-500 sm:col-span-2 relative overflow-hidden mt-4 sm:mt-8">
            <div className="absolute right-0 top-0 opacity-10 transform translate-x-1/4 -translate-y-1/4">
              <AlertTriangle size={120} />
            </div>
            <h3 className="text-xl font-display font-bold text-cream mb-2 flex items-center gap-2">
              <AlertTriangle size={20} className="text-terracotta-500" /> Black Cotton Soil
            </h3>
            <p className="text-sm text-slate-400">Highly expansive soil causing major structural challenges in central and western India due to high swelling and shrinkage.</p>
          </div>
        </motion.div>
        
      </div>
      
      {/* Scroll Down Indicator */}
      <motion.div 
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center opacity-50"
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        <span className="text-xs text-sand-300 tracking-widest uppercase mb-2">Scroll</span>
        <div className="w-px h-12 bg-gradient-to-b from-sand-300 to-transparent"></div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
