import React, { useRef, useMemo } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import { CelestialData } from '../types';
import { COLORS } from '../constants';

interface SystemNavigationProps {
  data: CelestialData[];
  onSelect: (id: string) => void;
}

export const SystemNavigation: React.FC<SystemNavigationProps> = ({ data, onSelect }) => {
  const groupRef = useRef<THREE.Group>(null);

  // Rotate the entire system slowly for a dynamic radar feel
  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.02;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Central Sun Glow */}
      <mesh position={[0, 0, 0]}>
         <sphereGeometry args={[8, 32, 32]} />
         <meshBasicMaterial color={COLORS.orange} transparent opacity={0.15} />
      </mesh>

      {data.map((planet, index) => {
        // Skip rendering orbit for Sol (distance 0), just render the body
        if (planet.id === 'sol') {
             return (
                <group key={planet.id} position={[0, 0, 0]} onClick={() => onSelect(planet.id)}>
                    <mesh>
                        <sphereGeometry args={[4, 32, 32]} />
                        <meshBasicMaterial color={planet.color} />
                    </mesh>
                    <Html position={[0, -5, 0]} center>
                         <div className="text-xs font-jura text-[#ffaa00] tracking-widest cursor-pointer hover:text-white transition-colors">SOL</div>
                    </Html>
                </group>
             );
        }

        // Calculate Orbital Position
        // We use a fixed pseudo-random angle based on index so it looks scattered but consistent
        const angle = index * 2.4; 
        const radius = planet.distance * 0.6; // Scale down slightly for viewability
        const x = Math.cos(angle) * radius;
        const z = Math.sin(angle) * radius;

        return (
            <group key={planet.id}>
                {/* Orbit Track Line */}
                <mesh rotation={[-Math.PI / 2, 0, 0]}>
                    <ringGeometry args={[radius - 0.1, radius + 0.1, 128]} />
                    <meshBasicMaterial color={COLORS.line} opacity={0.2} transparent side={THREE.DoubleSide} />
                </mesh>

                {/* Planet Group at Position */}
                <group position={[x, 0, z]}>
                    {/* Planet Node */}
                    <mesh 
                        onClick={(e) => { e.stopPropagation(); onSelect(planet.id); }}
                        onPointerOver={() => document.body.style.cursor = 'pointer'}
                        onPointerOut={() => document.body.style.cursor = 'auto'}
                    >
                        <sphereGeometry args={[planet.radius * 0.8, 32, 32]} />
                        <meshBasicMaterial color={planet.color} />
                    </mesh>

                    {/* Rings (Visual only) */}
                    {planet.hasRings && (
                        <mesh rotation={[Math.PI/3, 0, 0]}>
                            <ringGeometry args={[planet.radius * 1.2, planet.radius * 2, 32]} />
                            <meshBasicMaterial color={planet.color} side={THREE.DoubleSide} transparent opacity={0.4} />
                        </mesh>
                    )}

                    {/* Vertical "Tactical" Drop Line to Orbit Plane */}
                    <mesh position={[0, -2, 0]}>
                        <cylinderGeometry args={[0.02, 0.02, 4, 8]} />
                        <meshBasicMaterial color={COLORS.dim} opacity={0.5} transparent />
                    </mesh>

                    {/* Label */}
                    <Html position={[0, 3, 0]} center zIndexRange={[100, 0]}>
                        <div 
                            className="flex flex-col items-center cursor-pointer group"
                            onClick={(e) => { e.stopPropagation(); onSelect(planet.id); }}
                        >
                            <span className="text-[10px] font-jura text-[#6d7d8c] group-hover:text-white transition-colors tracking-widest bg-black/50 px-1 backdrop-blur-sm border border-transparent group-hover:border-[#c82337]">
                                {planet.name}
                            </span>
                        </div>
                    </Html>
                </group>
            </group>
        )
      })}
    </group>
  );
};