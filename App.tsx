import React, { useState, Suspense, useMemo, useEffect } from 'react';
import { Canvas, useThree, useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { EffectComposer, Bloom, Noise, Vignette } from '@react-three/postprocessing';
import * as THREE from 'three';
// @ts-ignore
import { AnaglyphEffect } from 'three/examples/jsm/effects/AnaglyphEffect';

import { SOLAR_SYSTEM_DATA, COLORS } from './constants';
import { DetailView } from './components/DetailView';
import { SystemNavigation } from './components/SystemNavigation';
import { ContourBackground } from './components/ContourBackground';
import { StarField } from './components/StarField';
import { UI } from './components/UI';
import { TransitionLayer } from './components/TransitionLayer';

// Stereoscopic Effect Component
const StereoEffectRenderer = () => {
    const { gl, scene, camera, size } = useThree();
    const effect = useMemo(() => new AnaglyphEffect(gl), [gl]);
    
    useEffect(() => {
        effect.setSize(size.width, size.height);
    }, [effect, size]);

    useFrame(() => {
        effect.render(scene, camera);
    }, 1); // Render priority 1 to override default

    return null;
}

const App: React.FC = () => {
  const [viewMode, setViewMode] = useState<'SYSTEM' | 'DETAIL'>('SYSTEM');
  const [activePlanetId, setActivePlanetId] = useState<string>('sol');
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [pendingPlanetId, setPendingPlanetId] = useState<string | null>(null);

  const activePlanet = SOLAR_SYSTEM_DATA.find(p => p.id === activePlanetId);

  const handlePlanetSelect = (id: string) => {
    if (id === activePlanetId && viewMode === 'DETAIL') return;
    setPendingPlanetId(id);
    setIsTransitioning(true);
  };

  const handleBackToSystem = () => {
    setPendingPlanetId(null); // Go back to null (system)
    setIsTransitioning(true);
  };

  const onTransitionComplete = () => {
    setIsTransitioning(false);
    if (pendingPlanetId) {
        setActivePlanetId(pendingPlanetId);
        setViewMode('DETAIL');
    } else {
        setViewMode('SYSTEM');
    }
  };

  return (
    <div className="w-screen h-screen relative bg-[#0e141f] overflow-hidden">
      <TransitionLayer active={isTransitioning} onTransitionComplete={onTransitionComplete} />

      {/* 3D Scene */}
      <div className="absolute inset-0 z-0">
        <Canvas
          // Position camera high up and back for isometric view in System mode
          camera={{ position: [0, 60, 90], fov: 45 }}
          gl={{ antialias: false, powerPreference: "high-performance" }}
          dpr={[1, 2]}
        >
          <color attach="background" args={[COLORS.navy]} />
          
          <ContourBackground />
          <StarField />
          
          <ambientLight intensity={0.5} />
          <pointLight position={[0, 20, 0]} intensity={2} /> 
          <pointLight position={[100, 100, 100]} intensity={0.5} />

          <Suspense fallback={null}>
            {viewMode === 'SYSTEM' ? (
                <>
                     {/* Allow rotating around the center of the system */}
                     <OrbitControls 
                        enableZoom={true} 
                        enablePan={true} 
                        maxPolarAngle={Math.PI / 2.2} 
                        minDistance={20}
                        maxDistance={250}
                        target={[0, 0, 0]}
                     />
                     <SystemNavigation data={SOLAR_SYSTEM_DATA} onSelect={handlePlanetSelect} />
                     
                     {/* Standard Effects for System View */}
                     <EffectComposer>
                        <Bloom luminanceThreshold={0.4} luminanceSmoothing={0.9} height={300} intensity={0.5} />
                        <Noise opacity={0.15} />
                        <Vignette eskil={false} offset={0.1} darkness={1.1} />
                     </EffectComposer>
                </>
            ) : (
                <>
                    <OrbitControls enableZoom={true} maxDistance={20} minDistance={planetRadius(activePlanet) * 1.5} />
                    {activePlanet && <DetailView planet={activePlanet} />}
                    
                    {/* Stereoscopic Effect for Detail View */}
                    <StereoEffectRenderer />
                </>
            )}
          </Suspense>
        </Canvas>
      </div>

      <UI 
        viewMode={viewMode}
        activePlanet={SOLAR_SYSTEM_DATA.find(p => p.id === (pendingPlanetId || activePlanetId))} 
        onBack={handleBackToSystem}
        onZoom={() => {}}
      />
    </div>
  );
};

// Helper
const planetRadius = (p: any) => p ? p.radius : 5;

export default App;