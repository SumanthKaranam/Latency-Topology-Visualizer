'use client';

import { getProviderColor } from '@/lib/utils';

const LEGEND_ITEMS = [
  { provider: 'AWS', color: '#FF9900', name: 'Amazon Web Services' },
  { provider: 'GCP', color: '#4285F4', name: 'Google Cloud Platform' },
  { provider: 'Azure', color: '#0078D4', name: 'Microsoft Azure' },
];

const LATENCY_LEVELS = [
  { level: 'Low', color: '#00FF00', range: '< 50ms' },
  { level: 'Medium', color: '#FFFF00', range: '50-150ms' },
  { level: 'High', color: '#FF0000', range: '> 150ms' },
];

export default function Legend() {
  return (
    <div className="bg-gray-800/50 dark:bg-gray-800/50 light:bg-white/80 backdrop-blur-sm rounded-lg p-4 border border-gray-700 dark:border-gray-700 light:border-gray-300">
      <h3 className="text-white dark:text-white light:text-gray-900 font-semibold mb-3 text-sm">Legend</h3>
      
      {/* Cloud Providers */}
      <div className="mb-4">
        <h4 className="text-gray-400 dark:text-gray-400 light:text-gray-600 text-xs mb-2">Cloud Providers</h4>
        <div className="space-y-1.5">
          {LEGEND_ITEMS.map(item => (
            <div key={item.provider} className="flex items-center gap-2">
              <div 
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: item.color }}
              />
              <span className="text-xs text-gray-300 dark:text-gray-300 light:text-gray-700">{item.name}</span>
            </div>
          ))}
        </div>
      </div>
      
      {/* Latency Levels */}
      <div>
        <h4 className="text-gray-400 dark:text-gray-400 light:text-gray-600 text-xs mb-2">Latency Levels</h4>
        <div className="space-y-1.5">
          {LATENCY_LEVELS.map(item => (
            <div key={item.level} className="flex items-center gap-2">
              <div 
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: item.color }}
              />
              <span className="text-xs text-gray-300 dark:text-gray-300 light:text-gray-700">
                {item.level} {item.range}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
