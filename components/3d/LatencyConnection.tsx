'use client';

import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { LatencyData } from '@/types';
import { latLonToVector3, createCurve, getLatencyColor } from '@/lib/utils';
import { EXCHANGES } from '@/lib/data/exchanges';

interface LatencyConnectionProps {
  latency: LatencyData;
  radius?: number;
}

export default function LatencyConnection({ latency, radius = 1 }: LatencyConnectionProps) {
  const lineRef = useRef<THREE.Line>(null);
  const pulseRef = useRef<THREE.Mesh>(null);
  const progress = useRef(0);
  
  const { sourceServer, targetServer, curve, points } = useMemo(() => {
    const source = EXCHANGES.find(e => e.id === latency.sourceId);
    const target = EXCHANGES.find(e => e.id === latency.targetId);
    
    if (!source || !target) {
      return { sourceServer: null, targetServer: null, curve: null, points: [] };
    }
    
    const startPos = latLonToVector3(source.coordinates.lat, source.coordinates.lon, radius);
    const endPos = latLonToVector3(target.coordinates.lat, target.coordinates.lon, radius);
    
    const connectionCurve = createCurve(startPos, endPos, 0.15);
    const curvePoints = connectionCurve.getPoints(50);
    
    return { 
      sourceServer: source, 
      targetServer: target, 
      curve: connectionCurve,
      points: curvePoints 
    };
  }, [latency, radius]);
  
  const color = getLatencyColor(latency.value);
  
  // Animate pulse along the connection
  useFrame((state, delta) => {
    if (pulseRef.current && curve) {
      progress.current += delta * 0.5;
      if (progress.current > 1) progress.current = 0;
      
      const point = curve.getPoint(progress.current);
      pulseRef.current.position.copy(point);
    }
  });
  
  if (!sourceServer || !targetServer || points.length === 0) {
    return null;
  }
  
  return (
    <group>
      {/* Connection line */}
      <primitive object={new THREE.Line(
        new THREE.BufferGeometry().setFromPoints(points),
        new THREE.LineBasicMaterial({ 
          color: color,
          transparent: true,
          opacity: 0.4
        })
      )} />
      
      {/* Animated pulse */}
      <mesh ref={pulseRef}>
        <sphereGeometry args={[0.008, 8, 8]} />
        <meshBasicMaterial color={color} />
      </mesh>
    </group>
  );
}
