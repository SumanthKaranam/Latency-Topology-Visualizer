'use client';

import { useState } from 'react';
import { ExchangeServer } from '@/types';
import { latLonToVector3, getProviderColor } from '@/lib/utils';
import { useAppStore } from '@/lib/store';
import { Html } from '@react-three/drei';

interface ExchangeMarkerProps {
  server: ExchangeServer;
  radius?: number;
}

export default function ExchangeMarker({ server, radius = 1 }: ExchangeMarkerProps) {
  const [hovered, setHovered] = useState(false);
  const { selectedExchangeId, setSelectedExchangeId, selectedServerPair, setSelectedServerPair } = useAppStore();
  
  const position = latLonToVector3(
    server.coordinates.lat, 
    server.coordinates.lon, 
    radius * 1.02
  );
  
  const color = getProviderColor(server.provider);
  const isSelected = selectedExchangeId === server.id;
  const isInPair = selectedServerPair?.includes(server.id);
  const scale = hovered || isSelected || isInPair ? 1.5 : 1;
  
  const handleClick = () => {
    // If no server selected, select this one
    if (!selectedExchangeId) {
      setSelectedExchangeId(server.id);
    } 
    // If clicking the same server, deselect
    else if (selectedExchangeId === server.id) {
      setSelectedExchangeId(null);
      setSelectedServerPair(null);
    }
    // If different server, create pair for historical data
    else {
      setSelectedServerPair([selectedExchangeId, server.id]);
      setSelectedExchangeId(null);
    }
  };
  
  return (
    <group position={position}>
      <mesh
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
        onClick={handleClick}
        scale={scale}
      >
        <sphereGeometry args={[0.01, 16, 16]} />
        <meshBasicMaterial 
          color={color}
        />
      </mesh>
      
      {/* Marker pin */}
      <mesh position={[0, 0.02, 0]} scale={scale}>
        <cylinderGeometry args={[0.001, 0.001, 0.02, 8]} />
        <meshBasicMaterial color={color} />
      </mesh>
      
      {/* Info tooltip on hover */}
      {(hovered || isSelected || isInPair) && (
        <Html distanceFactor={2}>
          <div className="bg-gray-900/95 text-white px-3 py-2 rounded-lg shadow-xl border border-gray-700 min-w-[200px] pointer-events-none">
            <div className="font-bold text-sm mb-1">{server.exchange}</div>
            <div className="text-xs text-gray-300">{server.location}</div>
            <div className="text-xs mt-1">
              <span 
                className="inline-block w-2 h-2 rounded-full mr-1" 
                style={{ backgroundColor: color }}
              />
              {server.provider} - {server.regionCode}
            </div>
            {isSelected && (
              <div className="text-xs mt-1 text-blue-400">
                Click another server to compare
              </div>
            )}
          </div>
        </Html>
      )}
    </group>
  );
}
