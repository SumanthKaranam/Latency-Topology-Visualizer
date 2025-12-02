'use client';

import { useEffect, useState } from 'react';
import { useAppStore } from '@/lib/store';
import { Activity, Server, Zap } from 'lucide-react';

export default function PerformanceMetrics() {
  const { realtimeLatency } = useAppStore();
  const [fps, setFps] = useState(60);
  const [mounted, setMounted] = useState(false);
  
  useEffect(() => {
    setMounted(true);
    // Simulate FPS monitoring
    const interval = setInterval(() => {
      setFps(Math.floor(55 + Math.random() * 10));
    }, 1000);
    
    return () => clearInterval(interval);
  }, []);
  
  const activeConnections = realtimeLatency.length;
  const avgLatency = realtimeLatency.length > 0
    ? Math.round(realtimeLatency.reduce((sum, l) => sum + l.value, 0) / realtimeLatency.length)
    : 0;
  
  // Prevent hydration mismatch by not rendering dynamic values until mounted
  if (!mounted) {
    return (
      <div className="bg-gray-800/50 dark:bg-gray-800/50 light:bg-white/80 backdrop-blur-sm rounded-lg p-4 border border-gray-700 dark:border-gray-700 light:border-gray-300">
        <h3 className="text-white dark:text-white light:text-gray-900 font-semibold mb-3 text-sm flex items-center gap-2">
          <Activity className="w-4 h-4" />
          Performance Metrics
        </h3>
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Zap className="w-4 h-4 text-yellow-400" />
              <span className="text-xs text-gray-300 dark:text-gray-300 light:text-gray-700">Render FPS</span>
            </div>
            <span className="text-xs font-semibold text-green-400">60</span>
          </div>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Server className="w-4 h-4 text-blue-400" />
              <span className="text-xs text-gray-300 dark:text-gray-300 light:text-gray-700">Active Connections</span>
            </div>
            <span className="text-xs font-semibold text-blue-400">0</span>
          </div>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Activity className="w-4 h-4 text-purple-400" />
              <span className="text-xs text-gray-300 dark:text-gray-300 light:text-gray-700">Avg Latency</span>
            </div>
            <span className="text-xs font-semibold text-purple-400">0ms</span>
          </div>
        </div>
      </div>
    );
  }
  return (
    <div className="bg-gray-800/50 dark:bg-gray-800/50 light:bg-white/80 backdrop-blur-sm rounded-lg p-4 border border-gray-700 dark:border-gray-700 light:border-gray-300">
      <h3 className="text-white dark:text-white light:text-gray-900 font-semibold mb-3 text-sm flex items-center gap-2">
        <Activity className="w-4 h-4" />
        Performance Metrics
      </h3>
      
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Zap className="w-4 h-4 text-yellow-400" />
            <span className="text-xs text-gray-300 dark:text-gray-300 light:text-gray-700">Render FPS</span>
          </div>
          <span className={`text-xs font-semibold ${fps > 50 ? 'text-green-400' : 'text-yellow-400'}`}>
            {fps}
          </span>
        </div>
        
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Server className="w-4 h-4 text-blue-400" />
            <span className="text-xs text-gray-300 dark:text-gray-300 light:text-gray-700">Active Connections</span>
          </div>
          <span className="text-xs font-semibold text-blue-400">
            {activeConnections}
          </span>
        </div>
        
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Activity className="w-4 h-4 text-purple-400" />
            <span className="text-xs text-gray-300 dark:text-gray-300 light:text-gray-700">Avg Latency</span>
          </div>
          <span className="text-xs font-semibold text-purple-400">
            {avgLatency}ms
          </span>
        </div>
      </div>
    </div>
  );
}
