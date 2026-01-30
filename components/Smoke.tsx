import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { Instance, Instances } from '@react-three/drei';

const TEMP_POS = new THREE.Vector3();

// Simple soft circle texture for smoke
const smokeTexture = new THREE.TextureLoader().load(
  'https://raw.githubusercontent.com/mrdoob/three.js/master/examples/textures/sprites/snowflake2.png'
);

interface SmokeParticleProps {
  position: [number, number, number];
  speed: number;
  scale: number;
  timeOffset: number;
}

const SmokeParticle: React.FC<SmokeParticleProps> = ({ position, speed, scale, timeOffset }) => {
  const ref = useRef<any>(null);
  
  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.elapsedTime + timeOffset;
    
    // Rise up
    const y = (t * speed) % 5; // Loop height
    
    // Wiggle
    const x = Math.sin(t * 0.5 + position[0]) * 0.2 + position[0];
    const z = Math.cos(t * 0.3 + position[2]) * 0.2 + position[2];
    
    // Fade in/out based on height
    // const opacity = Math.max(0, 1 - (y / 4));
    
    ref.current.position.set(x, position[1] + y, z);
    ref.current.scale.setScalar(scale * (1 + y * 0.5)); // Expand as it rises
    
    // Note: We can't easily change opacity per instance without custom shader or attributes,
    // so we use scale to simulate dissipation visually at the top or let it pop (simplified for perf)
    if (y > 3.5) ref.current.scale.setScalar(0);
  });

  return <Instance ref={ref} />;
};

export const Smoke = ({ active, position = [0, 0, 0] }: { active: boolean; position?: [number, number, number] }) => {
  const count = 30;
  
  const particles = useMemo(() => {
    return new Array(count).fill(0).map(() => ({
      speed: 0.2 + Math.random() * 0.2,
      scale: 0.1 + Math.random() * 0.2,
      timeOffset: Math.random() * 100,
      randomPos: [(Math.random() - 0.5) * 0.1, 0, (Math.random() - 0.5) * 0.1] as [number, number, number]
    }));
  }, []);

  if (!active) return null;

  return (
    <Instances range={count} position={position}>
      <planeGeometry args={[1, 1]} />
      <meshStandardMaterial 
        map={smokeTexture} 
        transparent 
        opacity={0.3} 
        depthWrite={false} 
        color="#cccccc" 
        side={THREE.DoubleSide}
      />
      {particles.map((p, i) => (
        <SmokeParticle 
          key={i} 
          position={p.randomPos} 
          speed={p.speed} 
          scale={p.scale} 
          timeOffset={p.timeOffset} 
        />
      ))}
    </Instances>
  );
};