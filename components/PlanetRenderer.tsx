import React, { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { CelestialData, BodyType } from '../types';
import * as Shaders from '../utils/shaders';
import { COLORS } from '../constants';

interface PlanetRendererProps {
  data: CelestialData;
}

export const PlanetRenderer: React.FC<PlanetRendererProps> = ({ data }) => {
  const meshRef = useRef<THREE.Mesh>(null);
  const cloudsRef = useRef<THREE.Mesh>(null);
  
  const uniforms = useMemo(() => {
    // Default uniforms
    return {
      uTime: { value: 0 },
      uColorA: { value: new THREE.Color(data.color) },
      uColorB: { value: new THREE.Color(data.color).multiplyScalar(0.5) },
      uColorC: { value: new THREE.Color('#ffffff') },
      uCloudCover: { value: 0.5 }
    };
  }, [data]);

  // Specific Configuration based on Planet ID/Type
  useMemo(() => {
    if (data.id === 'terra') {
      uniforms.uColorA.value.set('#1a2b4a'); // Ocean
      uniforms.uColorB.value.set('#3e6b48'); // Land
      uniforms.uColorC.value.set('#ffffff'); // Ice/Mountain
    } else if (data.id === 'mars') {
      uniforms.uColorA.value.set('#94544d'); // Base Red
      uniforms.uColorB.value.set('#5e2f2a'); // Dark patches
      uniforms.uColorC.value.set('#c77d75'); // Light dust
    } else if (data.id === 'jupiter') {
      uniforms.uColorA.value.set('#d7ab61'); 
      uniforms.uColorB.value.set('#e8e8e8');
    }
  }, [data, uniforms]);

  useFrame((state) => {
    if (meshRef.current) {
        // @ts-ignore
        meshRef.current.material.uniforms.uTime.value = state.clock.getElapsedTime();
    }
    if (cloudsRef.current) {
         // @ts-ignore
        cloudsRef.current.material.uniforms.uTime.value = state.clock.getElapsedTime();
        cloudsRef.current.rotation.y += 0.0005;
    }
  });

  // Select Shader
  let fragShader = Shaders.terrestrialFragment;
  if (data.type === BodyType.GAS_GIANT || data.type === BodyType.ICE_GIANT) fragShader = Shaders.gasGiantFragment;
  if (data.type === BodyType.STAR) fragShader = Shaders.starFragment;

  return (
    <group>
      {/* Primary Surface */}
      <mesh ref={meshRef}>
        <icosahedronGeometry args={[data.radius, 32]} />
        <shaderMaterial
          vertexShader={Shaders.vertexShader}
          fragmentShader={fragShader}
          uniforms={uniforms}
          transparent={data.type !== BodyType.STAR}
        />
      </mesh>

      {/* Cloud Layer (Earth/Venus only) */}
      {(data.id === 'terra' || data.id === 'venus') && (
        <mesh ref={cloudsRef} scale={[1.02, 1.02, 1.02]}>
          <icosahedronGeometry args={[data.radius, 32]} />
          <shaderMaterial
            vertexShader={Shaders.vertexShader}
            fragmentShader={Shaders.cloudFragment}
            uniforms={uniforms}
            transparent
            depthWrite={false}
            side={THREE.DoubleSide}
          />
        </mesh>
      )}

      {/* Atmosphere Glow / Rim */}
       <mesh scale={[1.15, 1.15, 1.15]}>
          <icosahedronGeometry args={[data.radius, 16]} />
          <meshBasicMaterial 
            color={data.color} 
            transparent 
            opacity={0.1} 
            wireframe 
          />
       </mesh>
    </group>
  );
};