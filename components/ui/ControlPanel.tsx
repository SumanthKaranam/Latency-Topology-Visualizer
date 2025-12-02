'use client';

import { useState } from 'react';
import { useAppStore } from '@/lib/store';
import { getUniqueExchanges } from '@/lib/data/exchanges';
import { Search, Filter, Eye, EyeOff, RotateCcw } from 'lucide-react';
import { CloudProvider } from '@/types';

export default function ControlPanel() {
  const { filters, setFilter, resetFilters } = useAppStore();
  const [showFilters, setShowFilters] = useState(true);
  
  const exchanges = getUniqueExchanges();
  const providers: CloudProvider[] = ['AWS', 'GCP', 'Azure'];
  
  const toggleExchange = (exchange: string) => {
    const newExchanges = filters.exchanges.includes(exchange)
      ? filters.exchanges.filter(e => e !== exchange)
      : [...filters.exchanges, exchange];
    setFilter('exchanges', newExchanges);
  };
  
  const toggleProvider = (provider: CloudProvider) => {
    const newProviders = filters.providers.includes(provider)
      ? filters.providers.filter(p => p !== provider)
      : [...filters.providers, provider];
    setFilter('providers', newProviders);
  };
  
  return (
    <div className="bg-gray-800/50 dark:bg-gray-800/50 light:bg-white/80 backdrop-blur-sm rounded-lg border border-gray-700 dark:border-gray-700 light:border-gray-300 overflow-hidden flex flex-col min-h-0">
      {/* Header - Fixed */}
      <div className="flex items-center justify-between p-3 md:p-4 border-b border-gray-700 dark:border-gray-700 light:border-gray-300 flex-shrink-0">
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 md:w-5 md:h-5 text-blue-400" />
          <h3 className="text-sm md:text-base text-white dark:text-white light:text-gray-900 font-semibold">Control Panel</h3>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="p-1.5 md:p-2 rounded hover:bg-gray-700 transition-colors"
            title={showFilters ? 'Hide filters' : 'Show filters'}
          >
            {showFilters ? 
              <EyeOff className="w-3 h-3 md:w-4 md:h-4 text-gray-400" /> : 
              <Eye className="w-3 h-3 md:w-4 md:h-4 text-gray-400" />
            }
          </button>
          <button
            onClick={resetFilters}
            className="p-1.5 md:p-2 rounded hover:bg-gray-700 transition-colors"
            title="Reset filters"
          >
            <RotateCcw className="w-3 h-3 md:w-4 md:h-4 text-gray-400" />
          </button>
        </div>
      </div>
      
      {showFilters && (
        <div className="flex-1 overflow-y-auto overflow-x-hidden p-3 md:p-4 space-y-3 md:space-y-4 scrollbar-thin scrollbar-thumb-gray-600 scrollbar-track-transparent">
          {/* Search */}
          <div className="flex-shrink-0">
            <label className="text-xs md:text-sm text-gray-300 dark:text-gray-300 light:text-gray-700 mb-2 block">Search Exchanges</label>
            <div className="relative">
              <Search className="absolute left-2 md:left-3 top-1/2 -translate-y-1/2 w-3 h-3 md:w-4 md:h-4 text-gray-400" />
              <input
                type="text"
                value={filters.searchQuery}
                onChange={(e) => setFilter('searchQuery', e.target.value)}
                placeholder="Search..."
                className="w-full pl-8 md:pl-10 pr-2 md:pr-4 py-1.5 md:py-2 bg-gray-700 dark:bg-gray-700 light:bg-white border border-gray-600 dark:border-gray-600 light:border-gray-300 rounded-lg text-white dark:text-white light:text-gray-900 text-xs md:text-sm focus:outline-none focus:border-blue-500"
              />
            </div>
          </div>
          
          {/* Exchange Filters */}
          <div className="flex-shrink-0">
            <label className="text-xs md:text-sm text-gray-300 dark:text-gray-300 light:text-gray-700 mb-2 block">Exchanges</label>
            <div className="flex flex-wrap gap-1.5 md:gap-2 max-h-32 md:max-h-40 overflow-y-auto overflow-x-hidden 
                            scrollbar-thin scrollbar-thumb-blue-500 scrollbar-track-gray-700 
                            scrollbar-thumb-rounded-full scrollbar-track-rounded-full
                            pr-1">
              {exchanges.map(exchange => (
                <button
                  key={exchange}
                  onClick={() => toggleExchange(exchange)}
                  className={`px-2 md:px-3 py-1 md:py-1.5 rounded text-xs font-medium transition-colors whitespace-nowrap ${
                    filters.exchanges.includes(exchange)
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                  }`}
                >
                  {exchange}
                </button>
              ))}
            </div>
            <p className="text-xs text-gray-500 mt-1">{exchanges.length} exchanges</p>
          </div>
          
          {/* Provider Filters */}
          <div className="flex-shrink-0">
            <label className="text-xs md:text-sm text-gray-300 dark:text-gray-300 light:text-gray-700 mb-2 block">Cloud Providers</label>
            <div className="flex flex-wrap gap-1.5 md:gap-2">
              {providers.map(provider => (
                <button
                  key={provider}
                  onClick={() => toggleProvider(provider)}
                  className={`px-2 md:px-3 py-1 md:py-1.5 rounded text-xs font-medium transition-colors ${
                    filters.providers.includes(provider)
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                  }`}
                >
                  {provider}
                </button>
              ))}
            </div>
          </div>
          
          {/* Latency Range */}
          <div className="flex-shrink-0">
            <label className="text-xs md:text-sm text-gray-300 dark:text-gray-300 light:text-gray-700 mb-2 block">
              Latency: {filters.latencyRange[0]}ms - {filters.latencyRange[1]}ms
            </label>
            <div className="space-y-1.5 md:space-y-2">
              <div className="flex gap-2 md:gap-3 items-center">
                <span className="text-xs text-gray-400 w-10 md:w-12 flex-shrink-0">{filters.latencyRange[0]}ms</span>
                <input
                  type="range"
                  min="0"
                  max="500"
                  value={filters.latencyRange[0]}
                  onChange={(e) => setFilter('latencyRange', [parseInt(e.target.value), filters.latencyRange[1]])}
                  className="flex-1 h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-blue-500"
                />
              </div>
              <div className="flex gap-2 md:gap-3 items-center">
                <span className="text-xs text-gray-400 w-10 md:w-12 flex-shrink-0">{filters.latencyRange[1]}ms</span>
                <input
                  type="range"
                  min="0"
                  max="500"
                  value={filters.latencyRange[1]}
                  onChange={(e) => setFilter('latencyRange', [filters.latencyRange[0], parseInt(e.target.value)])}
                  className="flex-1 h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-blue-500"
                />
              </div>
            </div>
          </div>
          
          {/* Layer Toggles */}
          <div className="flex-shrink-0">
            <label className="text-xs md:text-sm text-gray-300 dark:text-gray-300 light:text-gray-700 mb-2 block">Layers</label>
            <div className="bg-gray-900/50 rounded-lg p-2 mb-2">
              <div className="flex flex-wrap items-center gap-1.5 md:gap-2 text-xs text-gray-400">
                <div className="flex items-center gap-1">
                  <div className={`w-1.5 h-1.5 md:w-2 md:h-2 rounded-full ${filters.showRealtime ? 'bg-green-500' : 'bg-gray-600'}`} />
                  <span>Conn: {filters.showRealtime ? 'ON' : 'OFF'}</span>
                </div>
                <div className="flex items-center gap-1">
                  <div className={`w-1.5 h-1.5 md:w-2 md:h-2 rounded-full ${filters.showHistorical ? 'bg-green-500' : 'bg-gray-600'}`} />
                  <span>Chart: {filters.showHistorical ? 'ON' : 'OFF'}</span>
                </div>
                <div className="flex items-center gap-1">
                  <div className={`w-1.5 h-1.5 md:w-2 md:h-2 rounded-full ${filters.showRegions ? 'bg-green-500' : 'bg-gray-600'}`} />
                  <span>Regions: {filters.showRegions ? 'ON' : 'OFF'}</span>
                </div>
              </div>
            </div>
            <div className="space-y-1.5 md:space-y-2">
              <label className="flex items-center gap-1.5 md:gap-2 cursor-pointer hover:bg-gray-700/50 p-1.5 md:p-2 rounded transition-colors">
                <input
                  type="checkbox"
                  checked={filters.showRealtime}
                  onChange={(e) => setFilter('showRealtime', e.target.checked)}
                  className="w-3 h-3 md:w-4 md:h-4 rounded bg-gray-700 border-gray-600 accent-blue-500 flex-shrink-0"
                />
                <span className={`text-xs md:text-sm ${filters.showRealtime ? 'text-green-400 font-medium' : 'text-gray-400'}`}>
                  Real-time Connections
                </span>
              </label>
              <label className="flex items-center gap-1.5 md:gap-2 cursor-pointer hover:bg-gray-700/50 p-1.5 md:p-2 rounded transition-colors">
                <input
                  type="checkbox"
                  checked={filters.showHistorical}
                  onChange={(e) => setFilter('showHistorical', e.target.checked)}
                  className="w-3 h-3 md:w-4 md:h-4 rounded bg-gray-700 border-gray-600 accent-blue-500 flex-shrink-0"
                />
                <span className={`text-xs md:text-sm ${filters.showHistorical ? 'text-green-400 font-medium' : 'text-gray-400'}`}>
                  Historical Chart
                </span>
              </label>
              <label className="flex items-center gap-1.5 md:gap-2 cursor-pointer hover:bg-gray-700/50 p-1.5 md:p-2 rounded transition-colors">
                <input
                  type="checkbox"
                  checked={filters.showRegions}
                  onChange={(e) => setFilter('showRegions', e.target.checked)}
                  className="w-3 h-3 md:w-4 md:h-4 rounded bg-gray-700 border-gray-600 accent-blue-500 flex-shrink-0"
                />
                <span className={`text-xs md:text-sm ${filters.showRegions ? 'text-green-400 font-medium' : 'text-gray-400'}`}>
                  Region Markers
                </span>
              </label>
            </div>
          </div>
          
          {/* Bonus Features */}
          <div className="flex-shrink-0">
            <label className="text-xs md:text-sm text-gray-300 dark:text-gray-300 light:text-gray-700 mb-2 block">Bonus Features</label>
            <div className="space-y-1.5 md:space-y-2">
              <label className="flex items-center gap-1.5 md:gap-2 cursor-pointer hover:bg-gray-700/50 p-1.5 md:p-2 rounded transition-colors">
                <input
                  type="checkbox"
                  checked={filters.showHeatmap}
                  onChange={(e) => setFilter('showHeatmap', e.target.checked)}
                  className="w-3 h-3 md:w-4 md:h-4 rounded bg-gray-700 border-gray-600 accent-blue-500 flex-shrink-0"
                />
                <span className={`text-xs md:text-sm ${filters.showHeatmap ? 'text-yellow-400 font-medium' : 'text-gray-400'}`}>
                  🔥 Heatmap
                </span>
              </label>
              <label className="flex items-center gap-1.5 md:gap-2 cursor-pointer hover:bg-gray-700/50 p-1.5 md:p-2 rounded transition-colors">
                <input
                  type="checkbox"
                  checked={filters.showTopology}
                  onChange={(e) => setFilter('showTopology', e.target.checked)}
                  className="w-3 h-3 md:w-4 md:h-4 rounded bg-gray-700 border-gray-600 accent-blue-500 flex-shrink-0"
                />
                <span className={`text-xs md:text-sm ${filters.showTopology ? 'text-cyan-400 font-medium' : 'text-gray-400'}`}>
                  🌐 Topology
                </span>
              </label>
              <label className="flex items-center gap-1.5 md:gap-2 cursor-pointer hover:bg-gray-700/50 p-1.5 md:p-2 rounded transition-colors">
                <input
                  type="checkbox"
                  checked={filters.showDataFlow}
                  onChange={(e) => setFilter('showDataFlow', e.target.checked)}
                  className="w-3 h-3 md:w-4 md:h-4 rounded bg-gray-700 border-gray-600 accent-blue-500 flex-shrink-0"
                />
                <span className={`text-xs md:text-sm ${filters.showDataFlow ? 'text-purple-400 font-medium' : 'text-gray-400'}`}>
                  ⚡ Data Flow
                </span>
              </label>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
