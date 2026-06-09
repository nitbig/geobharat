import React, { useState } from 'react';
import IndiaMap from '../components/map/IndiaMap';
import SoilInfoPanel from '../components/map/SoilInfoPanel';
import { Layers } from 'lucide-react';
import { soilData } from '../data/soilData';

const SoilMap = () => {
  const [selectedState, setSelectedState] = useState(null);
  const [selectedSoil, setSelectedSoil] = useState(null);

  const handleRegionSelect = (stateName, soil) => {
    setSelectedState(stateName);
    setSelectedSoil(soil);
  };

  const handleClosePanel = () => {
    setSelectedState(null);
    setSelectedSoil(null);
  };

  return (
    <div className="min-h-screen pt-24 pb-12 flex flex-col">
      <div className="container-max px-4 md:px-8 mx-auto flex-grow flex flex-col">
        
        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 glass rounded-lg text-terracotta-500">
              <Layers size={24} />
            </div>
            <h1 className="text-3xl md:text-4xl font-display font-bold text-cream">Interactive Soil Map</h1>
          </div>
          <p className="text-slate-400 max-w-2xl">
            Explore the major soil deposits across Indian states. Click on any state to view its primary soil type and geotechnical properties.
          </p>
        </div>

        {/* Map Container */}
        <div className="relative flex-grow flex flex-col lg:flex-row gap-6 min-h-[600px]">
          
          {/* Main Map Area */}
          <div className="flex-grow relative">
            <IndiaMap onSelectRegion={handleRegionSelect} />
            <SoilInfoPanel 
              selectedState={selectedState} 
              selectedSoil={selectedSoil} 
              onClose={handleClosePanel} 
            />
            
            {/* Legend (Simplified version for now) */}
            <div className="absolute bottom-4 left-4 glass p-4 rounded-xl shadow-elevation-2 flex flex-col gap-2 z-10 pointer-events-none">
              <h4 className="text-xs font-semibold text-sand-300 uppercase tracking-wider mb-1">Major Soil Types</h4>
              <div className="grid grid-cols-2 gap-x-6 gap-y-2">
                {soilData.map(soil => (
                  <div key={soil.id} className="flex items-center gap-2">
                    <span 
                      className="w-3 h-3 rounded-sm shadow-sm" 
                      style={{ backgroundColor: soil.colorHex }}
                    ></span>
                    <span className="text-xs text-cream">{soil.name.replace(' Soil', '')}</span>
                  </div>
                ))}
              </div>
            </div>
            
            {/* Instructions */}
            {!selectedState && (
              <div className="absolute top-4 left-1/2 -translate-x-1/2 glass-light px-4 py-2 rounded-full text-sm text-sand-300 animate-pulse pointer-events-none z-10">
                Click on any state to explore
              </div>
            )}
          </div>
          
        </div>
      </div>
    </div>
  );
};

export default SoilMap;
