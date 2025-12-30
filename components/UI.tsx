import React from 'react';
import { CelestialData } from '../types';
import { COLORS, SOLAR_SYSTEM_DATA } from '../constants';

interface UIProps {
  viewMode: 'SYSTEM' | 'DETAIL';
  activePlanet: CelestialData | undefined;
  onBack: () => void;
  onZoom: (val: number) => void;
}

// Helper to generate fake science data
const getPlanetData = (id: string) => {
    switch(id) {
        case 'sol': return { topo: 'PLASMA / FUSION', atmos: 'H / He', temp: '5778 K', assets: '0' };
        case 'mercury': return { topo: 'SILICATE / CRATERED', atmos: 'TRACE / Na / K', temp: '440 K', assets: '1 (MESSENGER)' };
        case 'venus': return { topo: 'VOLCANIC / BASALT', atmos: 'CO2 / N2 / H2SO4', temp: '737 K', assets: '0' };
        case 'terra': return { topo: 'SILICATE / LIQUID_H2O', atmos: 'N2 / O2', temp: '288 K', assets: '5 DETECTED' };
        case 'mars': return { topo: 'IRON OXIDE / ICE', atmos: 'CO2 / Ar', temp: '210 K', assets: '3 (ROVERS)' };
        case 'jupiter': return { topo: 'GAS GIANT', atmos: 'H2 / He', temp: '165 K', assets: '2 (JUNO)' };
        case 'saturn': return { topo: 'GAS GIANT / RINGS', atmos: 'H2 / He', temp: '134 K', assets: '1 (CASSINI)' };
        case 'uranus': return { topo: 'ICE GIANT', atmos: 'H2 / He / CH4', temp: '76 K', assets: '0' };
        case 'neptune': return { topo: 'ICE GIANT', atmos: 'H2 / He / CH4', temp: '72 K', assets: '0' };
        default: return { topo: 'UNKNOWN', atmos: 'UNKNOWN', temp: '0 K', assets: '0' };
    }
};

export const UI: React.FC<UIProps> = ({ viewMode, activePlanet, onBack, onZoom }) => {
  const planetData = activePlanet ? getPlanetData(activePlanet.id) : null;

  return (
    <>
      {/* Brand Stripe */}
      <div className="brand-stripe">
        <div className="stripe-seg s-1"></div>
        <div className="stripe-seg s-2"></div>
        <div className="stripe-seg s-3"></div>
        <div className="stripe-seg s-4"></div>
      </div>

      {viewMode === 'DETAIL' && activePlanet ? (
        <>
            {/* RIGHT DOCK - DETAIL */}
            <div className="right-dock">
                <div className="header-block">
                    <h1>{activePlanet.name} <span style={{fontSize: '0.5em', opacity: 0.6, verticalAlign: 'middle'}}>[{activePlanet.type}]</span></h1>
                    <div className="sub-text">
                        SYS: <b>SOL</b> // DIST: <b>{activePlanet.distance} AU</b> // RADIUS: <b>{activePlanet.radius}</b>
                    </div>
                </div>

                <div className="data-block">
                    <div className="data-row">&gt; TOPO_SCAN: <span>{planetData?.topo}</span></div>
                    <div className="data-row">
                        &gt; ATMOS_SCAN: <span>{planetData?.atmos}</span> 
                        {activePlanet.id === 'terra' && <span className="alert ml-2">[LIFE_SUPPORT]</span>}
                    </div>
                    <div className="data-row">&gt; TEMP: <span>{planetData?.temp}</span></div>
                    <div className="data-row">&gt; ORBITAL_ASSETS: <span>{planetData?.assets}</span></div>
                </div>
            </div>

            {/* VERTICAL CONTROLS */}
            <div className="vertical-controls">
                <div className="v-slider-track">
                    <div className="v-ticks">
                        <div className="tick" title="50%"></div>
                        <div className="tick-sub"></div>
                        <div className="tick-sub"></div>
                        <div className="tick-sub"></div>
                        <div className="tick-sub"></div>
                        <div className="tick" title="100%"></div>
                        <div className="tick-sub"></div>
                        <div className="tick-sub"></div>
                        <div className="tick-sub"></div>
                        <div className="tick-sub"></div>
                        <div className="tick" title="200%"></div>
                    </div>
                    <input type="range" className="vertical" min="0" max="100" defaultValue="50" step="10" onChange={(e) => onZoom(Number(e.target.value))} />
                </div>
                <div className="v-label">OPTICS_ZOOM</div>
            </div>

            {/* SYSTEM MONITOR */}
            <div className="system-monitor-container" onClick={onBack} title="RETURN TO SYSTEM VIEW" style={{cursor: 'pointer'}}>
                <div className="monitor-label label-top">SYSTEM OVERVIEW // SOL</div>
                
                {/* Simulated Radar - Simplified for React */}
                <div className="absolute inset-0 overflow-hidden">
                     {/* Sun */}
                    <div className="sun-marker"></div>
                    
                    {/* Simplified Orbits and Markers */}
                    {SOLAR_SYSTEM_DATA.filter(p => p.id !== 'sol').map((p, i) => {
                         const size = 30 + (i * 24); // Fake orbit sizing
                         const isActive = p.id === activePlanet.id;
                         
                         // Fake position calculation
                         const angle = i * 2.4; 
                         const r = size / 2;
                         const x = Math.cos(angle) * r;
                         const y = Math.sin(angle) * r;

                         return (
                             <React.Fragment key={p.id}>
                                <div className="orbit-path" style={{width: size, height: size, borderColor: isActive ? '#c82337' : undefined, opacity: isActive ? 0.8 : 0.3}}></div>
                                <div className="planet-container" style={{transform: `translate(${x}px, ${y}px)`}}>
                                    <div className="planet-marker" style={{backgroundColor: isActive ? '#c82337' : undefined}}>
                                        {isActive && (
                                            <div className="target-reticle">
                                                <div className="reticle-corner rc-tl"></div>
                                                <div className="reticle-corner rc-tr"></div>
                                                <div className="reticle-corner rc-bl"></div>
                                                <div className="reticle-corner rc-br"></div>
                                            </div>
                                        )}
                                    </div>
                                </div>
                             </React.Fragment>
                         );
                    })}

                    <div className="scanner-line-sys"></div>
                </div>

                <div className="monitor-label label-bottom">
                    RETURN TO SYSTEM VIEW
                </div>
            </div>
        </>
      ) : (
        <>
             {/* SYSTEM VIEW UI */}
            <div className="right-dock">
                <div className="header-block">
                    <h1>SYSTEM : SOL</h1>
                    <div className="sub-text">SECTOR: <b>SOL_SYSTEM</b> // STAR: <b>G2V_DWARF</b> // BODIES: <b>{SOLAR_SYSTEM_DATA.length}</b></div>
                </div>

                <div className="data-block">
                    <div className="data-row">&gt; SYSTEM_OVERVIEW: <span className="alert">SOL</span></div>
                    <div className="data-row">&gt; STATUS: <span className="text-[#d7ab61]">ONLINE</span></div>
                    <div className="data-row">&gt; TERRESTRIAL: <span>4</span></div>
                    <div className="data-row">&gt; GIANTS: <span>4</span></div>
                </div>
            </div>
            
            {/* NAV STAGE HINT (Since 3D is interactive) */}
             <div className="absolute bottom-10 w-full text-center pointer-events-none">
                 <div className="text-[#e06236] text-xs font-jura tracking-[0.5em] animate-pulse">SELECT TARGET</div>
             </div>
        </>
      )}

      {/* Stereo Hint */}
      {viewMode === 'DETAIL' && (
          <div className="stereo-hint">
              STEREOSCOPIC_CAM: <b>ACTIVE</b>
          </div>
      )}
    </>
  );
};