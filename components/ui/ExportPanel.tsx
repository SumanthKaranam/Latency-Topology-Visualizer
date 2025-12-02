'use client';

import { Download, FileText, Image as ImageIcon } from 'lucide-react';
import { useAppStore } from '@/lib/store';
import { EXCHANGES } from '@/lib/data/exchanges';

export default function ExportPanel() {
  const { realtimeLatency, historicalLatency, latencyStats, selectedServerPair } = useAppStore();
  
  const exportToCSV = () => {
    if (historicalLatency.length === 0) {
      alert('Please select two servers to generate historical data for export');
      return;
    }
    
    const csvContent = [
      ['Timestamp', 'Latency (ms)'],
      ...historicalLatency.map(item => [
        new Date(item.timestamp).toISOString(),
        item.value.toString()
      ])
    ].map(row => row.join(',')).join('\n');
    
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `latency-report-${Date.now()}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };
  
  const exportToJSON = () => {
    const data = {
      timestamp: new Date().toISOString(),
      realtimeLatency: realtimeLatency.map(l => ({
        source: EXCHANGES.find(e => e.id === l.sourceId)?.name,
        target: EXCHANGES.find(e => e.id === l.targetId)?.name,
        latency: l.value,
        level: l.level,
        timestamp: l.timestamp
      })),
      historicalLatency: selectedServerPair ? {
        serverPair: selectedServerPair.map(id => EXCHANGES.find(e => e.id === id)?.name),
        statistics: latencyStats,
        data: historicalLatency
      } : null,
      totalServers: EXCHANGES.length,
      activeConnections: realtimeLatency.length
    };
    
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `latency-data-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };
  
  const exportReport = () => {
    const report = `
LATENCY TOPOLOGY REPORT
Generated: ${new Date().toLocaleString()}

SUMMARY
-------
Total Exchange Servers: ${EXCHANGES.length}
Active Connections: ${realtimeLatency.length}
Average Latency: ${realtimeLatency.length > 0 ? Math.round(realtimeLatency.reduce((sum, l) => sum + l.value, 0) / realtimeLatency.length) : 0}ms

${selectedServerPair ? `
HISTORICAL DATA
---------------
Server Pair: ${selectedServerPair.map(id => EXCHANGES.find(e => e.id === id)?.name).join(' <-> ')}
Minimum Latency: ${latencyStats.min}ms
Maximum Latency: ${latencyStats.max}ms
Average Latency: ${latencyStats.average}ms
Data Points: ${historicalLatency.length}
` : ''}

REAL-TIME CONNECTIONS
---------------------
${realtimeLatency.slice(0, 20).map(l => {
  const source = EXCHANGES.find(e => e.id === l.sourceId);
  const target = EXCHANGES.find(e => e.id === l.targetId);
  return `${source?.name} -> ${target?.name}: ${l.value}ms (${l.level})`;
}).join('\n')}
${realtimeLatency.length > 20 ? `\n... and ${realtimeLatency.length - 20} more connections` : ''}
    `.trim();
    
    const blob = new Blob([report], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `latency-report-${Date.now()}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };
  
  return (
    <div className="bg-gray-800/50 dark:bg-gray-800/50 light:bg-white/80 backdrop-blur-sm rounded-lg p-4 border border-gray-700 dark:border-gray-700 light:border-gray-300">
      <h3 className="text-white dark:text-white light:text-gray-900 font-semibold mb-3 text-sm flex items-center gap-2">
        <Download className="w-4 h-4" />
        Export Data
      </h3>
      
      <div className="space-y-2">
        <button
          onClick={exportToCSV}
          className="w-full flex items-center gap-2 px-3 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded text-sm transition-colors"
        >
          <FileText className="w-4 h-4" />
          Export Historical CSV
        </button>
        
        <button
          onClick={exportToJSON}
          className="w-full flex items-center gap-2 px-3 py-2 bg-green-600 hover:bg-green-700 text-white rounded text-sm transition-colors"
        >
          <Download className="w-4 h-4" />
          Export JSON Data
        </button>
        
        <button
          onClick={exportReport}
          className="w-full flex items-center gap-2 px-3 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded text-sm transition-colors"
        >
          <FileText className="w-4 h-4" />
          Export Text Report
        </button>
      </div>
      
      <p className="text-xs text-gray-400 dark:text-gray-400 light:text-gray-600 mt-3">
        Export current latency data in various formats for analysis and reporting
      </p>
    </div>
  );
}
