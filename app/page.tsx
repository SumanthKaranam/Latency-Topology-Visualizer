'use client';

import dynamic from 'next/dynamic';
import ControlPanel from '@/components/ui/ControlPanel';
import HistoricalChart from '@/components/ui/HistoricalChart';
import Legend from '@/components/ui/Legend';
import PerformanceMetrics from '@/components/ui/PerformanceMetrics';
import ExportPanel from '@/components/ui/ExportPanel';
import ThemeToggle from '@/components/ui/ThemeToggle';
import RealtimeUpdater from '@/components/RealtimeUpdater';

// Dynamically import Scene to avoid SSR issues with Three.js
const Scene = dynamic(() => import('@/components/3d/Scene'), { 
  ssr: false,
  loading: () => (
    <div className="w-full h-full flex items-center justify-center bg-gray-900">
      <div className="text-white">Loading 3D visualization...</div>
    </div>
  )
});

export default function Home() {
  return (
    <div className="h-screen w-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 light:from-gray-100 light:via-gray-50 light:to-gray-100 overflow-hidden">
      <RealtimeUpdater />
      
      {/* Header */}
      <header className="absolute top-0 left-0 right-0 z-10 bg-gray-900/80 dark:bg-gray-900/80 light:bg-white/80 backdrop-blur-sm border-b border-gray-700 dark:border-gray-700 light:border-gray-300">
        <div className="container mx-auto px-3 md:px-4 lg:px-6 py-2 md:py-3 lg:py-4 flex justify-between items-center gap-2 md:gap-4">
          <div className="flex-1 min-w-0">
            <h1 className="text-base md:text-lg lg:text-2xl font-bold text-white dark:text-white light:text-gray-900 truncate">
              Latency Topology Visualizer
            </h1>
            <p className="text-xs md:text-xs lg:text-sm text-gray-400 dark:text-gray-400 light:text-gray-600 mt-1 line-clamp-1 md:line-clamp-none">
              Real-time cryptocurrency exchange server latency monitoring across AWS, GCP, and Azure
            </p>
          </div>
          <div className="flex-shrink-0">
            <ThemeToggle />
          </div>
        </div>
      </header>
      
      {/* Main Content */}
      <div className="pt-16 md:pt-20 lg:pt-24 h-full flex flex-col md:flex-row gap-2 md:gap-2 lg:gap-4 px-2 md:px-3 lg:px-4 pb-2 md:pb-2 lg:pb-4 overflow-hidden">
        {/* Left Sidebar - Optimized widths for tablet */}
        <div className="hidden md:flex md:w-64 lg:w-96 flex-col gap-2 md:gap-3 lg:gap-4 overflow-y-auto overflow-x-hidden 
                        h-[calc(100vh-5rem)] md:h-[calc(100vh-6rem)] lg:h-[calc(100vh-8rem)]
                        scrollbar-thin scrollbar-thumb-gray-600 scrollbar-track-transparent
                        scrollbar-thumb-rounded-full scrollbar-track-rounded-full
                        pr-1 md:pr-2 flex-shrink-0">
          <ControlPanel />
          <PerformanceMetrics />
          <ExportPanel />
        </div>
        
        {/* 3D Visualization - Takes remaining space */}
        <div className="flex-1 rounded-lg overflow-hidden border border-gray-700 dark:border-gray-700 light:border-gray-300 bg-gray-900 dark:bg-gray-900 light:bg-gray-100 
                        min-h-[50vh] md:min-h-0
                        h-[50vh] md:h-[calc(100vh-5rem)] lg:h-[calc(100vh-8rem)]
                        w-full">
          <Scene />
        </div>
        
        {/* Right Sidebar - Optimized widths for tablet */}
        <div className="hidden md:flex md:w-56 lg:w-80 overflow-y-auto overflow-x-hidden
                        h-[calc(100vh-5rem)] md:h-[calc(100vh-6rem)] lg:h-[calc(100vh-8rem)]
                        scrollbar-thin scrollbar-thumb-gray-600 scrollbar-track-transparent
                        scrollbar-thumb-rounded-full scrollbar-track-rounded-full
                        pr-1 md:pr-2 flex-shrink-0 flex flex-col gap-2 md:gap-3 lg:gap-4">
          <Legend />
          <HistoricalChart />
        </div>
      </div>
      
      {/* Mobile Bottom Panel - Only for small screens */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-gray-900/95 backdrop-blur-sm border-t border-gray-700 z-20 max-h-[40vh] overflow-y-auto">
        <div className="p-4 space-y-4">
          <ControlPanel />
          <div className="grid grid-cols-2 gap-4">
            <Legend />
            <PerformanceMetrics />
          </div>
          <HistoricalChart />
          <ExportPanel />
        </div>
      </div>
    </div>
  );
}

