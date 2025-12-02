'use client';

import { useMemo } from 'react';
import * as THREE from 'three';
import { useAppStore } from '@/lib/store';
import { EXCHANGES } from '@/lib/data/exchanges';
import { latLonToVector3 } from '@/lib/utils';

interface LatencyHeatmapProps {
  radius?: number;
}

export default function LatencyHeatmap({ radius = 1 }: LatencyHeatmapProps) {
  const { realtimeLatency, filters } = useAppStore();
  
  const heatmapTexture = useMemo(() => {
    if (!filters.showHeatmap) return null;
    
    const canvas = document.createElement('canvas');
    canvas.width = 2048;
    canvas.height = 1024;
    const ctx = canvas.getContext('2d')!;
    
    // Start with transparent
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Create heatmap based on server locations and their latencies
    EXCHANGES.forEach(exchange => {
      const avgLatency = realtimeLatency
        .filter(l => l.sourceId === exchange.id || l.targetId === exchange.id)
        .reduce((sum, l) => sum + l.value, 0) / 
        Math.max(1, realtimeLatency.filter(l => l.sourceId === exchange.id || l.targetId === exchange.id).length);
      
      // Convert lat/lon to canvas coordinates
      const x = ((exchange.coordinates.lon + 180) / 360) * canvas.width;
      const y = ((90 - exchange.coordinates.lat) / 180) * canvas.height;
      
      // Color based on latency
      let color;
      if (avgLatency < 50) {
        color = `rgba(0, 255, 0, 0.3)`;
      } else if (avgLatency < 150) {
        color = `rgba(255, 255, 0, 0.3)`;
      } else {
        color = `rgba(255, 0, 0, 0.3)`;
      }
      
      // Draw radial gradient for heatmap effect
      const gradient = ctx.createRadialGradient(x, y, 0, x, y, 150);
      gradient.addColorStop(0, color);
      gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');
      
      ctx.fillStyle = gradient;
      ctx.fillRect(x - 150, y - 150, 300, 300);
    });
    
    const texture = new THREE.CanvasTexture(canvas);
    texture.needsUpdate = true;
    return texture;
  }, [realtimeLatency, filters.showHeatmap]);
  
  if (!filters.showHeatmap || !heatmapTexture) {
    return null;
  }
  
  return (
    <mesh>
      <sphereGeometry args={[radius * 1.01, 64, 64]} />
      <meshBasicMaterial 
        map={heatmapTexture}
        transparent
        opacity={0.8}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </mesh>
  );
}
