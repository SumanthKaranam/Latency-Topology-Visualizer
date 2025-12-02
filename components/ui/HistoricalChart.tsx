'use client';

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useAppStore } from '@/lib/store';
import { formatTimestamp } from '@/lib/utils';

const TIME_RANGES = [
  { label: '1 Hour', value: '1h', hours: 1 },
  { label: '24 Hours', value: '24h', hours: 24 },
  { label: '7 Days', value: '7d', hours: 168 },
  { label: '30 Days', value: '30d', hours: 720 },
];

export default function HistoricalChart() {
  const { 
    selectedServerPair, 
    historicalLatency, 
    latencyStats, 
    timeRange, 
    setTimeRange,
    filters 
  } = useAppStore();
  
  if (!filters.showHistorical || !selectedServerPair || historicalLatency.length === 0) {
    return (
      <div className="bg-gray-800/50 dark:bg-gray-800/50 light:bg-white/80 backdrop-blur-sm rounded-lg p-4 border border-gray-700 dark:border-gray-700 light:border-gray-300">
        <h3 className="text-white dark:text-white light:text-gray-900 font-semibold mb-2 text-sm">Historical Latency Trends</h3>
        {!filters.showHistorical ? (
          <p className="text-gray-400 dark:text-gray-400 light:text-gray-600 text-xs">
            Enable "Historical Chart Panel" in the Control Panel to view this section
          </p>
        ) : (
          <div className="space-y-2">
            <p className="text-gray-400 dark:text-gray-400 light:text-gray-600 text-xs">
              Click on two exchange markers on the globe to compare their latency history
            </p>
            <div className="bg-blue-500/10 border border-blue-500/30 rounded p-2 mt-2">
              <p className="text-blue-300 dark:text-blue-300 light:text-blue-600 text-xs">
                💡 <strong>Tip:</strong> Click one marker, then click another to see historical comparison
              </p>
            </div>
          </div>
        )}
      </div>
    );
  }
  
  const chartData = historicalLatency.map(item => ({
    timestamp: item.timestamp,
    time: formatTimestamp(item.timestamp),
    latency: item.value,
  }));
  
  return (
    <div className="bg-gray-800/50 dark:bg-gray-800/50 light:bg-white/80 backdrop-blur-sm rounded-lg p-4 border border-gray-700 dark:border-gray-700 light:border-gray-300 flex flex-col min-h-0">
      <div className="flex flex-col sm:flex-row justify-between items-start mb-3 gap-2 flex-shrink-0">
        <div className="flex-1 min-w-0">
          <h3 className="text-white dark:text-white light:text-gray-900 font-semibold mb-2 text-sm">Historical Latency Trends</h3>
          <div className="flex flex-wrap gap-3 text-xs">
            <div>
              <span className="text-gray-400 dark:text-gray-400 light:text-gray-600">Min:</span>
              <span className="text-green-400 ml-1 font-semibold">{latencyStats.min}ms</span>
            </div>
            <div>
              <span className="text-gray-400 dark:text-gray-400 light:text-gray-600">Avg:</span>
              <span className="text-yellow-400 ml-1 font-semibold">{latencyStats.average}ms</span>
            </div>
            <div>
              <span className="text-gray-400 dark:text-gray-400 light:text-gray-600">Max:</span>
              <span className="text-red-400 ml-1 font-semibold">{latencyStats.max}ms</span>
            </div>
          </div>
        </div>
        
        {/* Time range selector */}
        <div className="flex flex-col gap-1 flex-shrink-0">
          <span className="text-xs text-gray-400 dark:text-gray-400 light:text-gray-600">Time Range</span>
          <div className="flex gap-1">
            {TIME_RANGES.map(range => (
              <button
                key={range.value}
                onClick={() => setTimeRange(range.hours)}
                className={`px-2 py-1 rounded text-xs font-medium transition-all ${
                  timeRange === range.hours
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/50'
                    : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                }`}
              >
                {range.label.split(' ')[0]}
              </button>
            ))}
          </div>
        </div>
      </div>
      
      {/* Chart Container with proper sizing */}
      <div className="flex-1 min-h-[250px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart 
            data={chartData}
            margin={{ top: 5, right: 10, left: 0, bottom: 5 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
            <XAxis 
              dataKey="time" 
              stroke="#9CA3AF"
              tick={{ fontSize: 10 }}
              interval="preserveStartEnd"
              angle={-45}
              textAnchor="end"
              height={60}
            />
            <YAxis 
              stroke="#9CA3AF"
              tick={{ fontSize: 10 }}
              width={50}
              label={{ 
                value: 'Latency (ms)', 
                angle: -90, 
                position: 'insideLeft', 
                style: { fill: '#9CA3AF', fontSize: 10 } 
              }}
            />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: '#1F2937', 
                border: '1px solid #374151',
                borderRadius: '0.5rem',
                fontSize: '11px',
                padding: '8px'
              }}
              labelStyle={{ color: '#9CA3AF', marginBottom: '4px' }}
              itemStyle={{ color: '#3B82F6' }}
            />
            <Line 
              type="monotone" 
              dataKey="latency" 
              stroke="#3B82F6" 
              strokeWidth={2}
              dot={false}
              activeDot={{ r: 4, fill: '#3B82F6' }}
              name="Latency (ms)"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
