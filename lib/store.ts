import { create } from 'zustand';
import { FilterState, CloudProvider, LatencyData, HistoricalLatency, LatencyStats } from '@/types';
import { EXCHANGES } from './data/exchanges';
import { generateRealtimeLatency, generateHistoricalLatency, calculateLatencyStats } from './data/latency';

interface AppState {
  filters: FilterState;
  selectedServerPair: [string, string] | null;
  timeRange: number; // in hours
  realtimeLatency: LatencyData[];
  historicalLatency: HistoricalLatency[];
  latencyStats: LatencyStats;
  selectedExchangeId: string | null;
  
  // Actions
  setFilter: (key: keyof FilterState, value: any) => void;
  setSelectedServerPair: (pair: [string, string] | null) => void;
  setTimeRange: (hours: number) => void;
  updateRealtimeLatency: () => void;
  updateHistoricalLatency: () => void;
  setSelectedExchangeId: (id: string | null) => void;
  resetFilters: () => void;
}

const initialFilters: FilterState = {
  exchanges: EXCHANGES.map(e => e.exchange).filter((v, i, a) => a.indexOf(v) === i),
  providers: ['AWS', 'GCP', 'Azure'],
  latencyRange: [0, 500],
  searchQuery: '',
  showRealtime: true,
  showHistorical: true,
  showRegions: true,
  showHeatmap: false,
  showTopology: false,
  showDataFlow: false,
};

export const useAppStore = create<AppState>((set, get) => ({
  filters: initialFilters,
  selectedServerPair: null,
  timeRange: 24, // 24 hours default
  realtimeLatency: generateRealtimeLatency(),
  historicalLatency: [],
  latencyStats: { min: 0, max: 0, average: 0 },
  selectedExchangeId: null,
  
  setFilter: (key, value) => {
    set((state) => ({
      filters: {
        ...state.filters,
        [key]: value,
      },
    }));
  },
  
  setSelectedServerPair: (pair) => {
    set({ selectedServerPair: pair });
    if (pair) {
      get().updateHistoricalLatency();
    }
  },
  
  setTimeRange: (hours) => {
    set({ timeRange: hours });
    get().updateHistoricalLatency();
  },
  
  updateRealtimeLatency: () => {
    set({ realtimeLatency: generateRealtimeLatency() });
  },
  
  updateHistoricalLatency: () => {
    const { selectedServerPair, timeRange } = get();
    if (selectedServerPair) {
      const historical = generateHistoricalLatency(
        selectedServerPair[0],
        selectedServerPair[1],
        timeRange
      );
      const stats = calculateLatencyStats(historical);
      set({ historicalLatency: historical, latencyStats: stats });
    }
  },
  
  setSelectedExchangeId: (id) => {
    set({ selectedExchangeId: id });
  },
  
  resetFilters: () => {
    set({ filters: initialFilters });
  },
}));
