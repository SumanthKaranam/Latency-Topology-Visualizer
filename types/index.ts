export type CloudProvider = 'AWS' | 'GCP' | 'Azure';

export type LatencyLevel = 'low' | 'medium' | 'high';

export interface Coordinates {
  lat: number;
  lon: number;
}

export interface ExchangeServer {
  id: string;
  name: string;
  exchange: string;
  location: string;
  coordinates: Coordinates;
  provider: CloudProvider;
  regionCode: string;
}

export interface CloudRegion {
  id: string;
  provider: CloudProvider;
  name: string;
  code: string;
  coordinates: Coordinates;
  serverCount: number;
}

export interface LatencyData {
  id: string;
  sourceId: string;
  targetId: string;
  value: number; // in milliseconds
  timestamp: number;
  level: LatencyLevel;
}

export interface HistoricalLatency {
  timestamp: number;
  value: number;
}

export interface LatencyStats {
  min: number;
  max: number;
  average: number;
}

export interface TimeRange {
  label: string;
  value: string;
  hours: number;
}

export interface FilterState {
  exchanges: string[];
  providers: CloudProvider[];
  latencyRange: [number, number];
  searchQuery: string;
  showRealtime: boolean;
  showHistorical: boolean;
  showRegions: boolean;
  showHeatmap: boolean;
  showTopology: boolean;
  showDataFlow: boolean;
}
