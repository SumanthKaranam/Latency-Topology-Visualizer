'use client';

import { useEffect } from 'react';
import { useAppStore } from '@/lib/store';

export default function RealtimeUpdater() {
  const { updateRealtimeLatency } = useAppStore();
  
  useEffect(() => {
    // Update latency data every 8 seconds
    const interval = setInterval(() => {
      updateRealtimeLatency();
    }, 8000);
    
    return () => clearInterval(interval);
  }, [updateRealtimeLatency]);
  
  return null;
}
