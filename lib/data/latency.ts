import { LatencyData, LatencyLevel, HistoricalLatency } from '@/types';
import { EXCHANGES } from './exchanges';

// Simulate latency based on geographical distance
const calculateBaseLatency = (lat1: number, lon1: number, lat2: number, lon2: number): number => {
  const R = 6371; // Earth's radius in km
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a = 
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
    Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const distance = R * c;
  
  // Rough approximation: ~10ms per 1000km with some variance
  return (distance / 1000) * 10 + Math.random() * 20;
};

const getLatencyLevel = (latency: number): LatencyLevel => {
  if (latency < 50) return 'low';
  if (latency < 150) return 'medium';
  return 'high';
};

export const generateRealtimeLatency = (): LatencyData[] => {
  const latencies: LatencyData[] = [];
  const timestamp = Date.now();
  
  // Create connections between selected exchange pairs
  for (let i = 0; i < EXCHANGES.length; i++) {
    for (let j = i + 1; j < EXCHANGES.length; j++) {
      // Only create connections for some pairs to avoid clutter
      if (Math.random() > 0.6) {
        const source = EXCHANGES[i];
        const target = EXCHANGES[j];
        const baseLatency = calculateBaseLatency(
          source.coordinates.lat,
          source.coordinates.lon,
          target.coordinates.lat,
          target.coordinates.lon
        );
        
        latencies.push({
          id: `${source.id}-${target.id}`,
          sourceId: source.id,
          targetId: target.id,
          value: Math.round(baseLatency),
          timestamp,
          level: getLatencyLevel(baseLatency),
        });
      }
    }
  }
  
  return latencies;
};

export const generateHistoricalLatency = (
  sourceId: string,
  targetId: string,
  hours: number
): HistoricalLatency[] => {
  const historical: HistoricalLatency[] = [];
  const now = Date.now();
  const interval = (hours * 60 * 60 * 1000) / 100; // 100 data points
  
  const source = EXCHANGES.find(e => e.id === sourceId);
  const target = EXCHANGES.find(e => e.id === targetId);
  
  if (!source || !target) return [];
  
  const baseLatency = calculateBaseLatency(
    source.coordinates.lat,
    source.coordinates.lon,
    target.coordinates.lat,
    target.coordinates.lon
  );
  
  for (let i = 0; i < 100; i++) {
    const timestamp = now - (hours * 60 * 60 * 1000) + (i * interval);
    // Add some variance to make it realistic
    const variance = (Math.random() - 0.5) * 30;
    const value = Math.max(0, baseLatency + variance);
    
    historical.push({
      timestamp,
      value: Math.round(value),
    });
  }
  
  return historical;
};

export const calculateLatencyStats = (data: HistoricalLatency[]) => {
  if (data.length === 0) {
    return { min: 0, max: 0, average: 0 };
  }
  
  const values = data.map(d => d.value);
  return {
    min: Math.min(...values),
    max: Math.max(...values),
    average: Math.round(values.reduce((a, b) => a + b, 0) / values.length),
  };
};
