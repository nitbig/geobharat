import React, { useState } from 'react';
import { motion } from 'motion/react';

const FailureAnimations = () => {
  const [failureType, setFailureType] = useState('rutting');

  return (
    <div className="w-full">
      <div className="flex justify-center gap-2 mb-6">
        <button 
          onClick={() => setFailureType('rutting')}
          className={`px-3 py-1.5 rounded text-sm font-medium transition-colors ${failureType === 'rutting' ? 'bg-terracotta-500 text-cream' : 'glass text-slate-400 hover:text-cream'}`}
        >
          Rutting
        </button>
        <button 
          onClick={() => setFailureType('cracking')}
          className={`px-3 py-1.5 rounded text-sm font-medium transition-colors ${failureType === 'cracking' ? 'bg-terracotta-500 text-cream' : 'glass text-slate-400 hover:text-cream'}`}
        >
          Fatigue Cracking
        </button>
        <button 
          onClick={() => setFailureType('settlement')}
          className={`px-3 py-1.5 rounded text-sm font-medium transition-colors ${failureType === 'settlement' ? 'bg-terracotta-500 text-cream' : 'glass text-slate-400 hover:text-cream'}`}
        >
          Differential Settlement
        </button>
      </div>

      <div className="h-48 bg-charcoal-900 rounded-xl border border-clay-800 relative flex items-center justify-center overflow-hidden perspective-1000">
        
        {/* Rutting Animation */}
        {failureType === 'rutting' && (
          <motion.div className="w-full flex justify-center items-end h-full pb-8">
            <div className="w-64 h-16 bg-charcoal-800 relative">
              <div className="absolute top-0 w-full h-4 bg-charcoal-950 flex"></div>
              {/* Animated rut */}
              <motion.div 
                animate={{ 
                  clipPath: [
                    "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
                    "polygon(0% 0%, 30% 0%, 40% 40%, 60% 40%, 70% 0%, 100% 0%, 100% 100%, 0% 100%)"
                  ]
                }}
                transition={{ duration: 2, repeat: Infinity, repeatType: "reverse" }}
                className="absolute top-0 w-full h-8 bg-charcoal-950"
              />
              <motion.div 
                animate={{ y: [0, 12] }}
                transition={{ duration: 2, repeat: Infinity, repeatType: "reverse" }}
                className="absolute -top-12 left-1/2 -translate-x-1/2 w-12 h-12 bg-slate-500 rounded-full flex items-center justify-center border-4 border-slate-700"
              >
                <div className="w-4 h-4 rounded-full bg-slate-800"></div>
              </motion.div>
            </div>
            <div className="absolute bottom-2 text-xs text-terracotta-400 font-bold tracking-widest uppercase">Permanent Deformation in wheel path</div>
          </motion.div>
        )}

        {/* Cracking Animation */}
        {failureType === 'cracking' && (
          <div className="w-full h-full relative bg-charcoal-950">
            <motion.svg 
              className="absolute inset-0 w-full h-full opacity-60"
              viewBox="0 0 100 100" 
              preserveAspectRatio="none"
            >
              <motion.path 
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 2, repeat: Infinity }}
                d="M40,0 L45,20 L35,40 L50,60 L45,80 L60,100" 
                stroke="#C75B39" strokeWidth="1" fill="none" 
              />
              <motion.path 
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
                d="M60,0 L55,25 L65,45 L55,70 L70,100" 
                stroke="#C75B39" strokeWidth="1" fill="none" 
              />
              <motion.path 
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 2, repeat: Infinity, delay: 1 }}
                d="M35,40 L20,35 L10,50 L0,45" 
                stroke="#C75B39" strokeWidth="1" fill="none" 
              />
            </motion.svg>
            <div className="absolute bottom-2 w-full text-center text-xs text-terracotta-400 font-bold tracking-widest uppercase">Alligator / Fatigue Cracking</div>
          </div>
        )}

        {/* Settlement Animation */}
        {failureType === 'settlement' && (
          <div className="w-full flex justify-center items-end h-full pb-8">
            <motion.div 
              className="w-full h-16 flex border-t-4 border-charcoal-950"
              animate={{
                rotateZ: [0, -2, -5, -2, 0]
              }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            >
              <div className="flex-1 bg-[#3A2A1A] border-r-2 border-[#2A1A0A]"></div>
              <div className="flex-1 bg-[#3A2A1A] relative">
                <motion.div 
                  className="absolute inset-0 bg-[#2A1A0A] opacity-50"
                  animate={{ opacity: [0, 0.5, 0.8, 0.5, 0] }}
                  transition={{ duration: 4, repeat: Infinity }}
                ></motion.div>
              </div>
            </motion.div>
            <div className="absolute bottom-2 text-xs text-terracotta-400 font-bold tracking-widest uppercase">Subgrade Failure / Liquefaction</div>
          </div>
        )}

      </div>
    </div>
  );
};

export default FailureAnimations;
