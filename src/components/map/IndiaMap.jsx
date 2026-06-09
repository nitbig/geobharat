import React, { useState, useEffect } from 'react';
import { ComposableMap, Geographies, Geography, ZoomableGroup } from 'react-simple-maps';
import { soilData } from '../../data/soilData';
import { stateSoilMapping } from '../../data/soilRegions';

// We import the JSON directly
import indiaTopo from '../../data/india-states.json';

const IndiaMap = ({ onSelectRegion }) => {
  const [tooltipContent, setTooltipContent] = useState('');
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  // Helper to get color for a state
  const getStateColor = (stateName) => {
    const soilId = stateSoilMapping[stateName];
    if (!soilId) return '#2C3E50'; // default slate color
    const soil = soilData.find(s => s.id === soilId);
    return soil ? soil.colorHex : '#2C3E50';
  };

  return (
    <div className="relative w-full h-full min-h-[500px] flex items-center justify-center bg-charcoal-900 rounded-2xl border border-clay-800/50 overflow-hidden shadow-elevation-2">
      {/* Blueprint background for the map container */}
      <div className="absolute inset-0 bg-blueprint opacity-30 pointer-events-none"></div>

      {tooltipContent && (
        <div 
          className="absolute z-50 glass-strong p-3 rounded-lg shadow-elevation-3 pointer-events-none transition-opacity duration-200"
          style={{ 
            left: `${mousePos.x}px`, 
            top: `${mousePos.y - 10}px`,
            transform: 'translate(-50%, -100%)'
          }}
        >
          <div className="text-cream font-display font-medium">{tooltipContent.state}</div>
          <div className="text-xs text-slate-400 mt-1 flex items-center gap-2">
            <span 
              className="w-2 h-2 rounded-full inline-block" 
              style={{ backgroundColor: getStateColor(tooltipContent.state) }}
            ></span>
            {tooltipContent.soilName || 'Unknown Soil'}
          </div>
        </div>
      )}

      <ComposableMap
        projection="geoMercator"
        projectionConfig={{ scale: 1000, center: [80, 22] }}
        className="w-full h-full"
      >
        <ZoomableGroup zoom={1.2} maxZoom={4}>
          <Geographies geography={indiaTopo}>
            {({ geographies }) =>
              geographies.map((geo) => {
                const stateName = geo.properties.NAME_1;
                const soilId = stateSoilMapping[stateName];
                const soil = soilData.find(s => s.id === soilId);
                const color = getStateColor(stateName);

                return (
                  <Geography
                    key={geo.rsmKey}
                    geography={geo}
                    onMouseEnter={(e) => {
                      const rect = e.currentTarget.getBoundingClientRect();
                      setTooltipContent({
                        state: stateName,
                        soilName: soil ? soil.name : 'Data not available'
                      });
                    }}
                    onMouseMove={(e) => {
                      // Get mouse position relative to the container
                      const container = e.currentTarget.closest('.map-container') || document.body;
                      const rect = container.getBoundingClientRect();
                      setMousePos({
                        x: e.clientX - rect.left,
                        y: e.clientY - rect.top
                      });
                    }}
                    onMouseLeave={() => {
                      setTooltipContent('');
                    }}
                    onClick={() => {
                      if(onSelectRegion) onSelectRegion(stateName, soil);
                    }}
                    style={{
                      default: {
                        fill: color,
                        stroke: 'rgba(245, 230, 211, 0.2)',
                        strokeWidth: 0.5,
                        outline: 'none',
                        transition: 'all 0.3s'
                      },
                      hover: {
                        fill: color,
                        stroke: '#D4A574',
                        strokeWidth: 1.5,
                        outline: 'none',
                        filter: 'brightness(1.2) drop-shadow(0 0 5px rgba(255,255,255,0.3))',
                        cursor: 'pointer',
                        transition: 'all 0.3s'
                      },
                      pressed: {
                        fill: color,
                        stroke: '#C75B39',
                        strokeWidth: 2,
                        outline: 'none',
                        filter: 'brightness(0.9)'
                      }
                    }}
                  />
                );
              })
            }
          </Geographies>
        </ZoomableGroup>
      </ComposableMap>
    </div>
  );
};

export default IndiaMap;
