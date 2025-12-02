import * as THREE from 'three';
import { Coordinates } from '@/types';

// Convert lat/lon to 3D position on sphere
// Standard spherical coordinate conversion for Earth
export const latLonToVector3 = (lat: number, lon: number, radius: number = 1): THREE.Vector3 => {
  // Convert degrees to radians
  const latRad = lat * (Math.PI / 180);
  const lonRad = lon * (Math.PI / 180);
  
  // Standard spherical to Cartesian conversion
  // For Earth texture mapping (equirectangular projection):
  // - Latitude: -90 (South) to +90 (North)
  // - Longitude: -180 (West) to +180 (East)
  // - Texture maps: u = (lon + 180) / 360, v = (90 - lat) / 180
  
  // Three.js coordinate system:
  // - x: right/east (positive = east)
  // - y: up/north (positive = north)
  // - z: forward (positive = toward viewer)
  
  // Convert to spherical coordinates
  const phi = (90 - lat) * (Math.PI / 180); // Colatitude: 0 at North Pole, PI at South Pole
  const theta = (lon + 180) * (Math.PI / 180); // Longitude: 0 at -180° (left side of texture)
  
  // Spherical to Cartesian conversion
  const x = radius * Math.sin(phi) * Math.cos(theta);
  const y = radius * Math.cos(phi);
  const z = radius * Math.sin(phi) * Math.sin(theta);
  
  return new THREE.Vector3(x, y, z);
};

// Get color for cloud provider
export const getProviderColor = (provider: string): string => {
  switch (provider) {
    case 'AWS':
      return '#FF9900'; // AWS Orange
    case 'GCP':
      return '#4285F4'; // Google Blue
    case 'Azure':
      return '#0078D4'; // Azure Blue
    default:
      return '#888888';
  }
};

// Get color for latency level
export const getLatencyColor = (latency: number): string => {
  if (latency < 50) return '#00FF00'; // Green - low
  if (latency < 150) return '#FFFF00'; // Yellow - medium
  return '#FF0000'; // Red - high
};

// Format timestamp
export const formatTimestamp = (timestamp: number): string => {
  return new Date(timestamp).toLocaleTimeString();
};

// Format date
export const formatDate = (timestamp: number): string => {
  return new Date(timestamp).toLocaleDateString();
};

// Create curve between two points on sphere
export const createCurve = (start: THREE.Vector3, end: THREE.Vector3, altitude: number = 0.2) => {
  const mid = start.clone().add(end).multiplyScalar(0.5);
  mid.normalize().multiplyScalar(1 + altitude);
  
  return new THREE.QuadraticBezierCurve3(start, mid, end);
};
