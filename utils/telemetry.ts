import * as THREE from 'three';

export interface TelemetryData {
  ra: string;
  dec: string;
  dist: string;
}

export const calculateTelemetry = (camera: THREE.Camera, targetPosition: THREE.Vector3): TelemetryData => {
  const relPos = new THREE.Vector3().subVectors(camera.position, targetPosition);
  relPos.normalize();

  // Calculate Right Ascension (RA) - Longitude
  // Atan2 returns -PI to PI. Convert to 0-360 or Hours.
  let raRad = Math.atan2(relPos.x, relPos.z);
  if (raRad < 0) raRad += Math.PI * 2;
  const raDeg = raRad * (180 / Math.PI);
  
  // Calculate Declination (Dec) - Latitude
  const decRad = Math.asin(relPos.y);
  const decDeg = decRad * (180 / Math.PI);

  // Format
  const raH = Math.floor(raDeg / 15);
  const raM = Math.floor((raDeg % 15) * 4);
  const raS = ((raDeg % 15) * 4 - raM) * 60;

  const decD = Math.floor(Math.abs(decDeg));
  const decM = Math.floor((Math.abs(decDeg) - decD) * 60);
  const sign = decDeg >= 0 ? '+' : '-';

  return {
    ra: `${raH.toString().padStart(2, '0')}h ${raM.toString().padStart(2, '0')}m`,
    dec: `${sign}${decD.toString().padStart(2, '0')}° ${decM.toString().padStart(2, '0')}'`,
    dist: relPos.length().toFixed(2)
  };
};