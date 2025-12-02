'use client';

import { Canvas } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera, Stars } from '@react-three/drei';
import Globe from './Globe';
import ExchangeMarker from './ExchangeMarker';
import LatencyConnection from './LatencyConnection';
import RegionMarker from './RegionMarker';
import LatencyHeatmap from './LatencyHeatmap';
import NetworkTopology from './NetworkTopology';
import DataFlow from './DataFlow';
import { useAppStore } from '@/lib/store';
import { EXCHANGES } from '@/lib/data/exchanges';
import { CLOUD_REGIONS } from '@/lib/data/regions';
import { useEffect, useRef, useState } from 'react';

export default function Scene() {
  const { filters, realtimeLatency } = useAppStore();
  const canvasRef = useRef<HTMLDivElement>(null);
  const [dpr, setDpr] = useState<[number, number]>([1, 1.5]);
  
  // Set DPR based on device
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const devicePixelRatio = window.devicePixelRatio || 1;
      // Limit DPR for better performance on tablets
      const maxDpr = devicePixelRatio > 2 ? 1.5 : devicePixelRatio;
      setDpr([1, maxDpr] as [number, number]);
    }
  }, []);
  
  // Handle WebGL context loss
  useEffect(() => {
    const handleContextLost = (event: Event) => {
      event.preventDefault();
      console.warn('WebGL context lost, attempting to restore...');
    };
    
    const handleContextRestored = () => {
      console.log('WebGL context restored');
      if (canvasRef.current) {
        window.location.reload();
      }
    };
    
    const canvas = canvasRef.current?.querySelector('canvas');
    if (canvas) {
      canvas.addEventListener('webglcontextlost', handleContextLost);
      canvas.addEventListener('webglcontextrestored', handleContextRestored);
      
      return () => {
        canvas.removeEventListener('webglcontextlost', handleContextLost);
        canvas.removeEventListener('webglcontextrestored', handleContextRestored);
      };
    }
  }, []);
  
  // Filter exchanges based on current filters
  const filteredExchanges = EXCHANGES.filter(exchange => 
    filters.exchanges.includes(exchange.exchange) &&
    filters.providers.includes(exchange.provider) &&
    (filters.searchQuery === '' || 
     exchange.name.toLowerCase().includes(filters.searchQuery.toLowerCase()) ||
     exchange.exchange.toLowerCase().includes(filters.searchQuery.toLowerCase()))
  );
  
  // Filter regions based on provider filter
  const filteredRegions = CLOUD_REGIONS.filter(region =>
    filters.providers.includes(region.provider)
  );
  
  // Filter latency connections
  const filteredLatency = realtimeLatency.filter(latency => {
    const source = EXCHANGES.find(e => e.id === latency.sourceId);
    const target = EXCHANGES.find(e => e.id === latency.targetId);
    
    if (!source || !target) return false;
    
    return filteredExchanges.some(e => e.id === source.id) &&
           filteredExchanges.some(e => e.id === target.id) &&
           latency.value >= filters.latencyRange[0] &&
           latency.value <= filters.latencyRange[1];
  });
  
  return (
    <div ref={canvasRef} className="w-full h-full touch-none">
      <Canvas
        dpr={dpr}
        gl={{ 
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
          stencil: false,
          depth: true,
          preserveDrawingBuffer: false,
          failIfMajorPerformanceCaveat: false,
        }}
        camera={{ position: [0, 0, 2.5], fov: 75 }}
        onCreated={({ gl }) => {
          // Handle context loss
          gl.domElement.addEventListener('webglcontextlost', (e) => {
            e.preventDefault();
            console.warn('WebGL context lost');
          });
          
          gl.domElement.addEventListener('webglcontextrestored', () => {
            console.log('WebGL context restored');
          });
        }}
      >
        <PerspectiveCamera makeDefault position={[0, 0, 2.5]} />
        <OrbitControls 
          enablePan={true}
          enableZoom={true}
          enableRotate={true}
          minDistance={1.5}
          maxDistance={4}
          autoRotate={false}
          autoRotateSpeed={0.5}
          touches={{
            ONE: 2,
            TWO: 1
          }}
          rotateSpeed={0.5}
          zoomSpeed={0.8}
          panSpeed={0.8}
          enableDamping={true}
          dampingFactor={0.05}
        />
        
        {/* Lighting */}
        <ambientLight intensity={0.5} />
        <directionalLight position={[5, 3, 5]} intensity={1} />
        <pointLight position={[-5, -3, -5]} intensity={0.5} />
        
        {/* Stars background */}
        <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
        
        {/* Globe with all markers and connections inside the rotating group */}
        <Globe radius={1}>
          {/* Latency Heatmap Overlay */}
          <LatencyHeatmap radius={1} />
          
          {/* Network Topology */}
          <NetworkTopology radius={1} />
          
          {/* Exchange markers */}
          {filteredExchanges.map(exchange => (
            <ExchangeMarker key={exchange.id} server={exchange} radius={1} />
          ))}
          
          {/* Cloud region markers */}
          {filters.showRegions && filteredRegions.map(region => (
            <RegionMarker key={region.id} region={region} radius={1} />
          ))}
          
          {/* Latency connections */}
          {filters.showRealtime && filteredLatency.map(latency => (
            <LatencyConnection key={latency.id} latency={latency} radius={1} />
          ))}
          
          {/* Data Flow Visualization */}
          <DataFlow radius={1} />
        </Globe>
      </Canvas>
    </div>
  );
}
