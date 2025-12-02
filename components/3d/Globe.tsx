'use client';

import { useRef, useState, useEffect, forwardRef, useImperativeHandle } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface GlobeProps {
  radius?: number;
  children?: React.ReactNode;
}

export interface GlobeHandle {
  groupRef: React.RefObject<THREE.Group | null>;
}

const Globe = forwardRef<GlobeHandle, GlobeProps>(({ radius = 1, children }, ref) => {
  const meshRef = useRef<THREE.Mesh>(null);
  const groupRef = useRef<THREE.Group>(null);
  const [texture, setTexture] = useState<THREE.Texture | null>(null);
  const [textureError, setTextureError] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  
  // Expose the group ref to parent
  useImperativeHandle(ref, () => ({
    groupRef: groupRef
  }));
  
  useEffect(() => {
    // Create procedural texture as immediate fallback
    const createFallbackTexture = () => {
      const canvas = document.createElement('canvas');
      canvas.width = 2048;
      canvas.height = 1024;
      const ctx = canvas.getContext('2d')!;
      
      // Ocean gradient
      const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
      gradient.addColorStop(0, '#0d2847');
      gradient.addColorStop(0.5, '#1a3a52');
      gradient.addColorStop(1, '#0d2847');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      
      // Landmasses
      ctx.fillStyle = '#2d5a3d';
      ctx.strokeStyle = '#1a4028';
      ctx.lineWidth = 2;
      
      // North America
      ctx.beginPath();
      ctx.moveTo(280, 220);
      ctx.quadraticCurveTo(320, 180, 380, 200);
      ctx.quadraticCurveTo(450, 190, 500, 220);
      ctx.quadraticCurveTo(520, 280, 540, 350);
      ctx.quadraticCurveTo(530, 420, 500, 480);
      ctx.quadraticCurveTo(450, 500, 400, 490);
      ctx.quadraticCurveTo(350, 470, 320, 440);
      ctx.quadraticCurveTo(280, 380, 260, 320);
      ctx.quadraticCurveTo(250, 260, 280, 220);
      ctx.fill();
      ctx.stroke();
      
      // South America
      ctx.beginPath();
      ctx.moveTo(450, 520);
      ctx.quadraticCurveTo(480, 500, 500, 520);
      ctx.quadraticCurveTo(520, 580, 510, 650);
      ctx.quadraticCurveTo(490, 720, 460, 780);
      ctx.quadraticCurveTo(440, 820, 420, 800);
      ctx.quadraticCurveTo(400, 750, 410, 680);
      ctx.quadraticCurveTo(420, 620, 430, 560);
      ctx.quadraticCurveTo(435, 530, 450, 520);
      ctx.fill();
      ctx.stroke();
      
      // Europe
      ctx.beginPath();
      ctx.moveTo(980, 180);
      ctx.quadraticCurveTo(1020, 160, 1080, 180);
      ctx.quadraticCurveTo(1120, 200, 1140, 240);
      ctx.quadraticCurveTo(1130, 280, 1100, 300);
      ctx.quadraticCurveTo(1050, 310, 1000, 300);
      ctx.quadraticCurveTo(960, 280, 950, 240);
      ctx.quadraticCurveTo(950, 200, 980, 180);
      ctx.fill();
      ctx.stroke();
      
      // Africa
      ctx.beginPath();
      ctx.moveTo(1000, 340);
      ctx.quadraticCurveTo(1040, 320, 1100, 340);
      ctx.quadraticCurveTo(1140, 370, 1150, 420);
      ctx.quadraticCurveTo(1155, 500, 1140, 580);
      ctx.quadraticCurveTo(1120, 650, 1080, 700);
      ctx.quadraticCurveTo(1040, 720, 1000, 710);
      ctx.quadraticCurveTo(970, 680, 960, 620);
      ctx.quadraticCurveTo(950, 550, 960, 480);
      ctx.quadraticCurveTo(970, 400, 1000, 340);
      ctx.fill();
      ctx.stroke();
      
      // Asia
      ctx.beginPath();
      ctx.moveTo(1150, 200);
      ctx.quadraticCurveTo(1250, 160, 1350, 180);
      ctx.quadraticCurveTo(1450, 190, 1550, 220);
      ctx.quadraticCurveTo(1620, 250, 1650, 300);
      ctx.quadraticCurveTo(1660, 370, 1640, 440);
      ctx.quadraticCurveTo(1600, 500, 1540, 520);
      ctx.quadraticCurveTo(1450, 530, 1350, 510);
      ctx.quadraticCurveTo(1250, 480, 1180, 440);
      ctx.quadraticCurveTo(1130, 390, 1120, 320);
      ctx.quadraticCurveTo(1120, 250, 1150, 200);
      ctx.fill();
      ctx.stroke();
      
      // Australia
      ctx.beginPath();
      ctx.moveTo(1520, 620);
      ctx.quadraticCurveTo(1580, 610, 1640, 630);
      ctx.quadraticCurveTo(1680, 660, 1690, 710);
      ctx.quadraticCurveTo(1680, 760, 1640, 780);
      ctx.quadraticCurveTo(1580, 790, 1520, 770);
      ctx.quadraticCurveTo(1480, 750, 1470, 700);
      ctx.quadraticCurveTo(1480, 650, 1520, 620);
      ctx.fill();
      ctx.stroke();
      
      // Antarctica
      ctx.fillStyle = '#e8f4f8';
      ctx.fillRect(0, 900, canvas.width, 124);
      
      const fallbackTexture = new THREE.CanvasTexture(canvas);
      fallbackTexture.wrapS = THREE.RepeatWrapping;
      fallbackTexture.wrapT = THREE.ClampToEdgeWrapping;
      fallbackTexture.needsUpdate = true;
      return fallbackTexture;
    };
    
    // Set fallback texture immediately so globe is visible right away
    const fallbackTexture = createFallbackTexture();
    setTexture(fallbackTexture);
    
    // Try to load real Earth texture
    const loader = new THREE.TextureLoader();
    
    // Try multiple texture sources
    const textureUrls = [
      'https://threejs.org/examples/textures/planets/earth_atmos_2048.jpg',
      'https://raw.githubusercontent.com/mrdoob/three.js/dev/examples/textures/planets/earth_atmos_2048.jpg',
      'https://eoimages.gsfc.nasa.gov/images/imagerecords/73000/73909/world.topo.bathy.200412.3x5400x2700.jpg',
    ];
    
    const tryLoadTexture = (urlIndex: number) => {
      if (urlIndex >= textureUrls.length) {
        console.warn('All texture URLs failed, using fallback');
        setTextureError(true);
        return;
      }
      
      loader.load(
        textureUrls[urlIndex],
        (loadedTexture) => {
          // Success - use real texture
          loadedTexture.wrapS = THREE.RepeatWrapping;
          loadedTexture.wrapT = THREE.ClampToEdgeWrapping;
          loadedTexture.needsUpdate = true;
          setTexture(loadedTexture);
          setTextureError(false);
        },
        undefined,
        (error) => {
          // Failed - try next URL
          console.warn(`Failed to load texture from ${textureUrls[urlIndex]}, trying next...`);
          tryLoadTexture(urlIndex + 1);
        }
      );
    };
    
    // Start loading real texture
    tryLoadTexture(0);
  }, []);
  
  // Automatic slow rotation - rotate the entire group only when not hovered
  useFrame(() => {
    if (groupRef.current && !isHovered) {
      groupRef.current.rotation.y += 0.001;
    }
  });
  
  // Ensure we always have a texture
  const finalTexture = texture || (() => {
    const canvas = document.createElement('canvas');
    canvas.width = 1;
    canvas.height = 1;
    const ctx = canvas.getContext('2d')!;
    ctx.fillStyle = '#1a3a52';
    ctx.fillRect(0, 0, 1, 1);
    return new THREE.CanvasTexture(canvas);
  })();
  
  return (
    <group 
      ref={groupRef}
      onPointerEnter={() => setIsHovered(true)}
      onPointerLeave={() => setIsHovered(false)}
    >
      {/* Main globe */}
      <mesh ref={meshRef} rotation={[0, 0, 0]}>
        <sphereGeometry args={[radius, 64, 64]} />
        <meshPhongMaterial 
          map={finalTexture}
          emissive="#0a1a2a"
          emissiveIntensity={0.1}
          shininess={10}
        />
      </mesh>
      
      {/* Atmosphere glow */}
      <mesh>
        <sphereGeometry args={[radius * 1.01, 64, 64]} />
        <meshBasicMaterial 
          color="#4a9eff"
          transparent
          opacity={0.1}
          side={THREE.BackSide}
        />
      </mesh>
      
      {/* Render children inside the rotating group */}
      {children}
    </group>
  );
});

Globe.displayName = 'Globe';

export default Globe;
