'use client';

import { CloudRegion } from '@/types';
import { latLonToVector3, getProviderColor } from '@/lib/utils';

interface RegionMarkerProps {
  region: CloudRegion;
  radius?: number;
}

export default function RegionMarker({ region, radius = 1 }: RegionMarkerProps) {
  const position = latLonToVector3(
    region.coordinates.lat,
    region.coordinates.lon,
    radius * 1.015
  );
  
  const color = getProviderColor(region.provider);
  
  return (
    <group position={position}>
      {/* Region indicator ring */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.015, 0.02, 32]} />
        <meshBasicMaterial 
          color={color}
          transparent
          opacity={0.3}
          side={2}
        />
      </mesh>
    </group>
  );
}
