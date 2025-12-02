'use client';

import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useAppStore } from '@/lib/store';
import { EXCHANGES } from '@/lib/data/exchanges';
import { latLonToVector3, createCurve } from '@/lib/utils';

interface DataFlowProps {
  radius?: number;
}

export default function DataFlow({ radius = 1 }: DataFlowProps) {
  const { filters, realtimeLatency } = useAppStore();
  const groupRef = useRef<THREE.Group>(null);
  
  const flows = useMemo(() => {
    if (!filters.showDataFlow) return [];
    
    return realtimeLatency.slice(0, 10).map(latency => {
      const source = EXCHANGES.find(e => e.id === latency.sourceId);
      const target = EXCHANGES.find(e => e.id === latency.targetId);
      
      if (!source || !target) return null;
      
      const startPos = latLonToVector3(source.coordinates.lat, source.coordinates.lon, radius);
      const endPos = latLonToVector3(target.coordinates.lat, target.coordinates.lon, radius);
      const curve = createCurve(startPos, endPos, 0.15);
      
      // Create particles along the curve
      const particleCount = 5;
      const particles: { position: THREE.Vector3; progress: number }[] = [];
      
      for (let i = 0; i < particleCount; i++) {
        particles.push({
          position: new THREE.Vector3(),
          progress: i / particleCount
        });
      }
      
      return {
        curve,
        particles,
        color: new THREE.Color().setHSL(0.6, 1, 0.5)
      };
    }).filter(Boolean);
  }, [realtimeLatency, radius, filters.showDataFlow]);
  
  useFrame((state, delta) => {
    if (!filters.showDataFlow || !groupRef.current) return;
    
    flows.forEach((flow, flowIndex) => {
      if (!flow) return;
      
      flow.particles.forEach((particle, particleIndex) => {
        particle.progress += delta * 0.2;
        if (particle.progress > 1) particle.progress = 0;
        
        const point = flow.curve.getPoint(particle.progress);
        particle.position.copy(point);
      });
    });
    
    // Rotate the entire group slowly
    groupRef.current.rotation.y += delta * 0.1;
  });
  
  if (!filters.showDataFlow) {
    return null;
  }
  
  return (
    <group ref={groupRef}>
      {flows.map((flow, flowIndex) => {
        if (!flow) return null;
        
        return (
          <group key={flowIndex}>
            {flow.particles.map((particle, particleIndex) => (
              <mesh key={particleIndex} position={particle.position}>
                <sphereGeometry args={[0.005, 8, 8]} />
                <meshBasicMaterial color={flow.color} />
              </mesh>
            ))}
          </group>
        );
      })}
    </group>
  );
}
