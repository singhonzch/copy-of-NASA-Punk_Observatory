import React, { useRef, useState, useEffect } from 'react';
import * as THREE from 'three';
import { useFrame, useThree } from '@react-three/fiber';
import { CelestialData } from '../types';
import { PlanetRenderer } from './PlanetRenderer';
import { calculateTelemetry, TelemetryData } from '../utils/telemetry';
import { Html } from '@react-three/drei';

interface DetailViewProps {
  planet: CelestialData;
}

export const DetailView: React.FC<DetailViewProps> = ({ planet }) => {
  const { camera } = useThree();
  const groupRef = useRef<THREE.Group>(null);
  const [telemetry, setTelemetry] = useState<TelemetryData>({ ra: '00h 00m', dec: '+00° 00\'', dist: '0.00' });

  // Initial Camera Setup for "Tilt"
  useEffect(() => {
    // Position camera slightly above (y) and back (z) to create a downward look
    // This creates a "NASA" style orbital observation perspective
    const distance = planet.radius * 3.0;
    const height = planet.radius * 2.0;
    
    // Set the position and focus on the center of the planet (0,0,0)
    camera.position.set(0, height, distance);
    camera.lookAt(0, 0, 0);
  }, [camera, planet]);

  useFrame((_, delta) => {
    if (groupRef.current) {
        // Apply smooth rotation based on delta time
        // Multiplier (25) ensures the movement is visible but majestic
        groupRef.current.rotation.y += planet.rotationSpeed * delta * 25;
        
        // Update Telemetry
        const t = calculateTelemetry(camera, groupRef.current.position);
        setTelemetry(t);
    }
  });

  return (
    <group>
        <group ref={groupRef}>
            <PlanetRenderer data={planet} />
            
            {/* Rings */}
            {planet.hasRings && (
                <mesh rotation={[Math.PI/3, 0, 0]}>
                    <ringGeometry args={[planet.radius * 1.4, planet.radius * 2.2, 128]} />
                    <meshBasicMaterial color={planet.color} side={THREE.DoubleSide} transparent opacity={0.3} />
                </mesh>
            )}
        </group>

        {/* Telemetry HTML Overlay attached to object for 3D feel */}
        <Html position={[planet.radius + 2, planet.radius + 1, 0]}>
            <div className="w-32 border-l border-[#e06236] pl-2 bg-black/40 backdrop-blur-sm p-2 font-mono text-[10px] text-[#e06236]">
                <div>RA: {telemetry.ra}</div>
                <div>DEC: {telemetry.dec}</div>
                <div>DIST: {telemetry.dist} km</div>
            </div>
        </Html>
    </group>
  );
};