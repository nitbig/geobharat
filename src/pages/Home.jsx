import React from 'react';
import HeroSection from '../sections/HeroSection';
import BlackCottonSpecial from '../sections/BlackCottonSpecial';
import { soilData } from '../data/soilData';
import { Link } from 'react-router-dom';
import { ArrowRight, BarChart3, Building2 } from 'lucide-react';

const Home = () => {
  return (
    <div className="min-h-screen">
      <HeroSection />
      
      {/* Soil Overview Section */}
      <section className="section-padding bg-charcoal-900 border-t border-clay-800/50 relative overflow-hidden">
        <div className="container-max px-4 md:px-8 mx-auto">
          <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <h2 className="text-3xl md:text-4xl font-display font-bold text-cream mb-4">India's Foundation</h2>
              <p className="text-slate-400 max-w-2xl text-lg">Understanding the 8 major soil types is crucial for civil engineering planning across the subcontinent.</p>
            </div>
            <Link to="/soil-types" className="btn-secondary whitespace-nowrap">
              View All Types <ArrowRight size={18} />
            </Link>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {soilData.slice(0, 4).map(soil => (
              <Link to={`/soil/${soil.id}`} key={soil.id} className="glass hover-lift p-6 rounded-2xl border-t-4 group" style={{ borderTopColor: soil.colorHex }}>
                <h4 className="font-display font-bold text-xl text-cream mb-2 group-hover:text-sand-300 transition-colors">{soil.name}</h4>
                <p className="text-sm text-slate-400 line-clamp-2 mb-4">{soil.basicInfo.distribution}</p>
                <div className="text-xs font-semibold uppercase tracking-wider flex justify-between items-center text-slate-500">
                  <span>View Details</span>
                  <ArrowRight size={14} className="transform group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Special Module */}
      <BlackCottonSpecial />

      {/* Quick Applications */}
      <section className="section-padding bg-gradient-to-b from-charcoal-950 to-midnight-900 border-t border-clay-800 relative">
        <div className="container-max px-4 md:px-8 mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-full glass mb-4 text-terracotta-400">
              <Building2 size={24} />
            </div>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-cream mb-4">Engineering Applications</h2>
            <p className="text-slate-400 text-lg">See how soil behavior dictates structural design choices.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="glass p-8 rounded-2xl hover-glow">
              <h3 className="text-2xl font-display font-bold text-cream mb-4">Foundation Engineering</h3>
              <p className="text-slate-400 mb-6">Learn which foundation types (shallow, raft, pile) are recommended for different soil profiles and bearing capacities.</p>
              <Link to="/foundations" className="text-sand-300 font-medium hover:text-terracotta-400 transition-colors flex items-center gap-2">
                Explore Foundations <ArrowRight size={16} />
              </Link>
            </div>
            
            <div className="glass p-8 rounded-2xl hover-glow">
              <h3 className="text-2xl font-display font-bold text-cream mb-4">Highway Design</h3>
              <p className="text-slate-400 mb-6">Understand how subgrade strength (CBR value) affects pavement thickness and the risk of rutting or failure.</p>
              <Link to="/highway" className="text-sand-300 font-medium hover:text-terracotta-400 transition-colors flex items-center gap-2">
                Explore Highways <ArrowRight size={16} />
              </Link>
            </div>
            
            <div className="glass p-8 rounded-2xl hover-glow">
              <h3 className="text-2xl font-display font-bold text-cream mb-4">Virtual Geotech Lab</h3>
              <p className="text-slate-400 mb-6">Run interactive simulations of standard Proctor, Atterberg limits, Sieve analysis, and Direct Shear tests.</p>
              <Link to="/lab" className="text-sand-300 font-medium hover:text-terracotta-400 transition-colors flex items-center gap-2">
                Enter Virtual Lab <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
