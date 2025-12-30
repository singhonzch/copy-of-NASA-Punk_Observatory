export enum BodyType {
  STAR = 'STAR',
  TERRESTRIAL = 'TERRESTRIAL',
  GAS_GIANT = 'GAS_GIANT',
  ICE_GIANT = 'ICE_GIANT'
}

export interface CelestialData {
  id: string;
  name: string;
  type: BodyType;
  description: string;
  distance: number; // Distance from center (simulated AU)
  radius: number; // Size relative to others
  color: string;
  orbitSpeed: number;
  rotationSpeed: number;
  hasRings?: boolean;
  moons?: number;
  temperature?: string;
  gravity?: string;
}

export interface CameraTarget {
  position: [number, number, number];
  lookAt: [number, number, number];
}