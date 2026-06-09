import React from 'react';
import { Link } from 'react-router-dom';
import { Map, Layers, Building, Compass, ArrowUpRight } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-charcoal-950 border-t border-clay-800 pt-16 pb-8 relative overflow-hidden">
      {/* Decorative background element */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-px bg-gradient-to-r from-transparent via-terracotta-500/50 to-transparent"></div>
      
      <div className="container-max px-4 md:px-8 mx-auto relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          {/* Brand Column */}
          <div className="col-span-1 md:col-span-2 lg:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 flex items-center justify-center rounded-full bg-gradient-to-br from-terracotta-500 to-clay-600">
                <Map size={16} className="text-cream" />
              </div>
              <span className="font-display font-bold text-xl text-cream">
                Geo<span className="text-terracotta-400">Bharat</span>
              </span>
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed mb-6">
              A premium interactive civil engineering platform exploring India's major soil deposits through geotechnical and foundation engineering.
            </p>
            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-full glass flex items-center justify-center text-clay-300 hover:text-terracotta-400 hover:bg-clay-800/50 transition-colors cursor-pointer">
                <Compass size={18} />
              </div>
              <div className="w-10 h-10 rounded-full glass flex items-center justify-center text-clay-300 hover:text-terracotta-400 hover:bg-clay-800/50 transition-colors cursor-pointer">
                <Layers size={18} />
              </div>
              <div className="w-10 h-10 rounded-full glass flex items-center justify-center text-clay-300 hover:text-terracotta-400 hover:bg-clay-800/50 transition-colors cursor-pointer">
                <Building size={18} />
              </div>
            </div>
          </div>

          {/* Links 1 */}
          <div>
            <h4 className="font-display font-semibold text-cream mb-4">Explore</h4>
            <ul className="space-y-3">
              <li><Link to="/map" className="text-sm text-slate-400 hover:text-sand-300 transition-colors flex items-center gap-1 group">India Soil Map <ArrowUpRight size={12} className="opacity-0 -translate-y-1 translate-x-1 group-hover:opacity-100 group-hover:translate-y-0 group-hover:translate-x-0 transition-all" /></Link></li>
              <li><Link to="/soil-types" className="text-sm text-slate-400 hover:text-sand-300 transition-colors">Soil Types</Link></li>
              <li><Link to="/engineering" className="text-sm text-slate-400 hover:text-sand-300 transition-colors">Engineering Properties</Link></li>
              <li><Link to="/case-studies" className="text-sm text-slate-400 hover:text-sand-300 transition-colors">Case Studies</Link></li>
            </ul>
          </div>

          {/* Links 2 */}
          <div>
            <h4 className="font-display font-semibold text-cream mb-4">Applications</h4>
            <ul className="space-y-3">
              <li><Link to="/foundations" className="text-sm text-slate-400 hover:text-sand-300 transition-colors">Foundation Engineering</Link></li>
              <li><Link to="/highway" className="text-sm text-slate-400 hover:text-sand-300 transition-colors">Highway Engineering</Link></li>
              <li><Link to="/lab" className="text-sm text-slate-400 hover:text-sand-300 transition-colors">Virtual Geotech Lab</Link></li>
              <li><Link to="/quiz" className="text-sm text-slate-400 hover:text-sand-300 transition-colors">Learning Hub</Link></li>
            </ul>
          </div>

          {/* Contact / Newsletter */}
          <div>
            <h4 className="font-display font-semibold text-cream mb-4">Built for Civil Engineers</h4>
            <p className="text-sm text-slate-400 mb-4">Join thousands of students and professionals learning geotechnical engineering.</p>
            <div className="flex">
              <input type="email" placeholder="Email address" className="bg-midnight-900 border border-clay-700 rounded-l-md px-4 py-2 text-sm text-cream focus:outline-none focus:border-terracotta-500 w-full" />
              <button className="bg-terracotta-500 hover:bg-terracotta-600 text-cream px-4 py-2 rounded-r-md transition-colors">
                Join
              </button>
            </div>
          </div>

        </div>

        <div className="border-t border-clay-800/50 pt-8 flex flex-col md:flex-row items-center justify-between">
          <p className="text-xs text-slate-500 mb-4 md:mb-0">
            &copy; {new Date().getFullYear()} GeoBharat. Educational purpose only.
          </p>
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <span>Made with</span>
            <span className="text-terracotta-500">♥</span>
            <span>for Civil Engineering</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
