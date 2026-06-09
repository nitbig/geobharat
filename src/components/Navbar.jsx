import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Map as MapIcon } from 'lucide-react';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Soil Map', path: '/map' },
    { name: 'Soil Types', path: '/soil-types' },
    { name: 'Engineering', path: '/engineering' },
    { name: 'Foundations', path: '/foundations' },
    { name: 'Highway', path: '/highway' },
    { name: 'Virtual Lab', path: '/lab' },
    { name: 'Case Studies', path: '/case-studies' },
    { name: 'Quiz', path: '/quiz' },
  ];

  const isActive = (path) => {
    if (path === '/' && location.pathname !== '/') return false;
    return location.pathname.startsWith(path);
  };

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'glass-strong py-3' : 'bg-transparent py-5'}`}>
      <div className="container-max px-4 md:px-8 mx-auto flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="relative w-10 h-10 flex items-center justify-center rounded-full bg-gradient-to-br from-terracotta-500 to-clay-600 shadow-glow-terracotta group-hover:scale-105 transition-transform duration-300">
            <MapIcon size={20} className="text-cream" />
          </div>
          <span className="font-display font-bold text-xl tracking-tight text-cream">
            Geo<span className="text-terracotta-400">Bharat</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-1">
          <Link to="/map" className="px-3 py-2 text-sm font-medium text-slate-300 hover:text-sand-300 hover:bg-charcoal-900 rounded-lg transition-all duration-200">Map</Link>
          <Link to="/soil-types" className="px-3 py-2 text-sm font-medium text-slate-300 hover:text-sand-300 hover:bg-charcoal-900 rounded-lg transition-all duration-200">Soils</Link>
          <Link to="/foundations" className="px-3 py-2 text-sm font-medium text-slate-300 hover:text-sand-300 hover:bg-charcoal-900 rounded-lg transition-all duration-200">Foundations</Link>
          <Link to="/highway" className="px-3 py-2 text-sm font-medium text-slate-300 hover:text-sand-300 hover:bg-charcoal-900 rounded-lg transition-all duration-200">Highways</Link>
          <Link to="/profile-visualizer" className="px-3 py-2 text-sm font-medium text-slate-300 hover:text-sand-300 hover:bg-charcoal-900 rounded-lg transition-all duration-200">Profiles</Link>
          <Link to="/lab" className="px-3 py-2 text-sm font-medium text-slate-300 hover:text-sand-300 hover:bg-charcoal-900 rounded-lg transition-all duration-200">Lab</Link>
          <Link to="/case-studies" className="px-3 py-2 text-sm font-medium text-slate-300 hover:text-sand-300 hover:bg-charcoal-900 rounded-lg transition-all duration-200">Cases</Link>
          <Link to="/learning-hub" className="px-3 py-2 text-sm font-medium text-slate-300 hover:text-sand-300 hover:bg-charcoal-900 rounded-lg transition-all duration-200">Hub</Link>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden flex items-center">
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="text-slate-300 hover:text-sand-300 focus:outline-none p-2"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <div className="md:hidden glass border-t border-clay-800">
          <div className="px-2 pt-2 pb-4 grid grid-cols-2 gap-1">
            <Link to="/map" className="block px-3 py-2 rounded-md text-sm font-medium text-slate-300 hover:text-sand-300 hover:bg-charcoal-900" onClick={() => setMobileMenuOpen(false)}>Map</Link>
            <Link to="/soil-types" className="block px-3 py-2 rounded-md text-sm font-medium text-slate-300 hover:text-sand-300 hover:bg-charcoal-900" onClick={() => setMobileMenuOpen(false)}>Soil Types</Link>
            <Link to="/foundations" className="block px-3 py-2 rounded-md text-sm font-medium text-slate-300 hover:text-sand-300 hover:bg-charcoal-900" onClick={() => setMobileMenuOpen(false)}>Foundations</Link>
            <Link to="/highway" className="block px-3 py-2 rounded-md text-sm font-medium text-slate-300 hover:text-sand-300 hover:bg-charcoal-900" onClick={() => setMobileMenuOpen(false)}>Highways</Link>
            <Link to="/profile-visualizer" className="block px-3 py-2 rounded-md text-sm font-medium text-slate-300 hover:text-sand-300 hover:bg-charcoal-900" onClick={() => setMobileMenuOpen(false)}>Soil Profiles</Link>
            <Link to="/lab" className="block px-3 py-2 rounded-md text-sm font-medium text-slate-300 hover:text-sand-300 hover:bg-charcoal-900" onClick={() => setMobileMenuOpen(false)}>Virtual Lab</Link>
            <Link to="/case-studies" className="block px-3 py-2 rounded-md text-sm font-medium text-slate-300 hover:text-sand-300 hover:bg-charcoal-900" onClick={() => setMobileMenuOpen(false)}>Case Studies</Link>
            <Link to="/learning-hub" className="block px-3 py-2 rounded-md text-sm font-medium text-slate-300 hover:text-sand-300 hover:bg-charcoal-900" onClick={() => setMobileMenuOpen(false)}>Learning Hub</Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
