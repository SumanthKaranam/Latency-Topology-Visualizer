'use client';

import { useMemo } from 'react';
import * as THREE from 'three';
import { Line } from '@react-three/drei';
import { useAppStore } from '@/lib/store';
import { EXCHANGES } from '@/lib/data/exchanges';
import { CLOUD_REGIONS } from '@/lib/data/regions';
import { latLonToVector3 } from '@/lib/utils';

interface NetworkTopologyProps {
  radius?: number;
}

export default function NetworkTopology({ radius = 1 }: NetworkTopologyProps) {
  const { filters, realtimeLatency } = useAppStore();
  
  // Create topology graph showing connections through cloud regions
  // Move the conditional check inside useMemo to avoid hook order issues
  const topologyLines = useMemo(() => {
    // Early return inside useMemo is fine - it's not a hook
    if (!filters.showTopology) {
      return [];
    }
    
    const lines: { points: THREE.Vector3[]; color: string }[] = [];
    
    // For each exchange, draw line to its cloud region center
    EXCHANGES.forEach(exchange => {
      const region = CLOUD_REGIONS.find(r => 
        r.provider === exchange.provider && 
        r.code === exchange.regionCode
      );
      
      if (region) {
        const exchangePos = latLonToVector3(
          exchange.coordinates.lat,
          exchange.coordinates.lon,
          radius * 1.02
        );
        
        const regionPos = latLonToVector3(
          region.coordinates.lat,
          region.coordinates.lon,
          radius * 1.15
        );
        
        lines.push({
          points: [exchangePos, regionPos],
          color: '#00ffff'
        });
      }
    });
    
    // Connect regions of the same provider
    const providerGroups = CLOUD_REGIONS.reduce((acc, region) => {
      if (!acc[region.provider]) acc[region.provider] = [];
      acc[region.provider].push(region);
      return acc;
    }, {} as Record<string, typeof CLOUD_REGIONS>);
    
    Object.values(providerGroups).forEach(regions => {
      for (let i = 0; i < regions.length - 1; i++) {
        const pos1 = latLonToVector3(
          regions[i].coordinates.lat,
          regions[i].coordinates.lon,
          radius * 1.15
        );
        const pos2 = latLonToVector3(
          regions[i + 1].coordinates.lat,
          regions[i + 1].coordinates.lon,
          radius * 1.15
        );
        
        lines.push({
          points: [pos1, pos2],
          color: '#ff00ff'
        });
      }
    });
    
    return lines;
  }, [radius, filters.showTopology]);
  
  // Conditional rendering AFTER all hooks
  if (!filters.showTopology || topologyLines.length === 0) {
    return null;
  }
  
  return (
    <group>
      {topologyLines.map((line, index) => (
        <Line
          key={index}
          points={line.points}
          color={line.color}
          lineWidth={1}
          transparent
          opacity={0.3}
          dashed
          dashScale={50}
          dashSize={0.5}
          gapSize={0.5}
        />
      ))}
    </group>
  );
}
