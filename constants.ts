import { BodyType, CelestialData } from './types';

export const COLORS = {
  red: '#c82337',
  orange: '#e06236',
  yellow: '#d7ab61',
  blue: '#2f4c79',
  navy: '#0e141f',
  line: '#3b4e6b',
  white: '#e8e8e8',
  dim: '#6d7d8c',
};

export const SOLAR_SYSTEM_DATA: CelestialData[] = [
  {
    id: 'sol',
    name: 'SOL',
    type: BodyType.STAR,
    description: 'SPECTRAL CLASS G2V. MAIN SEQUENCE. PRIMARY ENERGY SOURCE.',
    distance: 0,
    radius: 12, // Visual scale for system view
    color: '#ffaa00',
    orbitSpeed: 0,
    rotationSpeed: 0.001,
    temperature: '5,778 K',
    gravity: '274.0 m/s²'
  },
  {
    id: 'mercury',
    name: 'MERCURY',
    type: BodyType.TERRESTRIAL,
    description: 'CORE REMNANT. EXTREME THERMAL VARIANCE. CRATERED SURFACE.',
    distance: 20,
    radius: 1.5,
    color: '#999999',
    orbitSpeed: 0.5,
    rotationSpeed: 0.005,
    temperature: '440 K',
    gravity: '3.7 m/s²'
  },
  {
    id: 'venus',
    name: 'VENUS',
    type: BodyType.TERRESTRIAL,
    description: 'SUPER-CRITICAL ATMOSPHERE. RUNAWAY GREENHOUSE. SULFURIC CLOUDS.',
    distance: 30,
    radius: 2.8,
    color: '#e6c288',
    orbitSpeed: 0.35,
    rotationSpeed: -0.002,
    temperature: '737 K',
    gravity: '8.87 m/s²'
  },
  {
    id: 'terra',
    name: 'TERRA',
    type: BodyType.TERRESTRIAL,
    description: 'HABITABLE ZONE. NITROGEN-OXYGEN ATMOSPHERE. LIQUID WATER.',
    distance: 45,
    radius: 3,
    color: '#2f4c79',
    orbitSpeed: 0.2,
    rotationSpeed: 0.01,
    moons: 1,
    temperature: '288 K',
    gravity: '9.8 m/s²'
  },
  {
    id: 'mars',
    name: 'MARS',
    type: BodyType.TERRESTRIAL,
    description: 'OXIDIZED REGOLITH. VALLES MARINERIS. SUBSURFACE ICE.',
    distance: 60,
    radius: 2.2,
    color: '#94544d',
    orbitSpeed: 0.15,
    rotationSpeed: 0.009,
    moons: 2,
    temperature: '210 K',
    gravity: '3.71 m/s²'
  },
  {
    id: 'jupiter',
    name: 'JUPITER',
    type: BodyType.GAS_GIANT,
    description: 'GAS GIANT. METALLIC HYDROGEN CORE. GREAT RED SPOT.',
    distance: 90,
    radius: 8,
    color: '#d7ab61',
    orbitSpeed: 0.08,
    rotationSpeed: 0.04,
    moons: 79,
    temperature: '165 K',
    gravity: '24.79 m/s²'
  },
  {
    id: 'saturn',
    name: 'SATURN',
    type: BodyType.GAS_GIANT,
    description: 'EXTENSIVE RING SYSTEM. LOW DENSITY HYDROGEN-HELIUM.',
    distance: 120,
    radius: 7,
    color: '#e0d8cc',
    orbitSpeed: 0.05,
    rotationSpeed: 0.038,
    hasRings: true,
    moons: 82,
    temperature: '134 K',
    gravity: '10.44 m/s²'
  },
  {
    id: 'uranus',
    name: 'URANUS',
    type: BodyType.ICE_GIANT,
    description: 'ICE GIANT. AXIAL TILT 97.77 DEGREES. METHANE ATMOSPHERE.',
    distance: 150,
    radius: 5,
    color: '#7fffd4',
    orbitSpeed: 0.03,
    rotationSpeed: -0.02,
    temperature: '76 K',
    gravity: '8.69 m/s²'
  },
  {
    id: 'neptune',
    name: 'NEPTUNE',
    type: BodyType.ICE_GIANT,
    description: 'SUPERSONIC WINDS. ACTIVE CLIMATE. DARK SPOTS.',
    distance: 180,
    radius: 4.8,
    color: '#3e54e8',
    orbitSpeed: 0.02,
    rotationSpeed: 0.02,
    temperature: '72 K',
    gravity: '11.15 m/s²'
  }
];