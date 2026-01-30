import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { Cylinder } from '@react-three/drei';
import { useStore } from '../store';
import { IncenseState } from '../types';
import { Smoke } from './Smoke';

export const PlayerHands = () => {
  const { incenseState } = useStore();
  const handGroup = useRef<THREE.Group>(null);
  const stickRef = useRef<THREE.Mesh>(null);
  const flameRef = useRef<THREE.Mesh>(null);
  
  const isLit = incenseState === IncenseState.LIT;
  const isPlaced = incenseState === IncenseState.PLACED;
  const isIdle = incenseState === IncenseState.IDLE;

  useFrame((state) => {
    if (!handGroup.current) return;

    // Swaying motion (breathing) attached to camera
    const t = state.clock.elapsedTime;
    
    // Breathing sway
    handGroup.current.position.y = -0.3 + Math.sin(t * 1.5) * 0.005;
    handGroup.current.position.x = 0.2 + Math.cos(t * 1) * 0.005;
    
    // Make the ember glow pulse
    if (isLit && stickRef.current) {
         // Pulse scale slightly to simulate burning intensity
         const baseScale = isLit ? 1.5 : 1;
         const pulse = Math.sin(t * 20) * 0.1 + 1;
         stickRef.current.scale.setScalar(pulse * baseScale);
    }

    // Animate flame if lit
    if (isLit && flameRef.current) {
        // Flicker effect
        flameRef.current.scale.y = 1 + Math.sin(t * 40) * 0.3 + Math.cos(t * 20) * 0.1;
        flameRef.current.scale.x = 1 + Math.sin(t * 30) * 0.1;
        flameRef.current.scale.z = 1 + Math.cos(t * 30) * 0.1;
        flameRef.current.rotation.z = Math.sin(t * 10) * 0.1;
    }
  });

  if (isPlaced || isIdle) return null;

  return (
    <group ref={handGroup} position={[0.2, -0.3, -0.5]} rotation={[0.2, -0.2, 0]}>
       {/* Incense Stick */}
       <group rotation={[0.2, 0, 0]}> 
          {/* Stick Body */}
          <Cylinder args={[0.004, 0.004, 0.4, 8]} position={[0, 0.2, 0]}>
             <meshStandardMaterial color="#8d6e63" />
          </Cylinder>
          
          {/* Tip (Ember) */}
          <mesh ref={stickRef} position={[0, 0.4, 0]}>
             <sphereGeometry args={[0.004]} />
             <meshBasicMaterial color={isLit ? "#ff4400" : "#5d4037"} toneMapped={false} />
          </mesh>

          {/* Flame & Light Logic */}
          {isLit && (
             <group position={[0, 0.4, 0]}>
                {/* Main Flame Core */}
                <mesh ref={flameRef} position={[0, 0.02, 0]}>
                    <coneGeometry args={[0.008, 0.05, 8]} />
                    <meshBasicMaterial color="#ffcc00" toneMapped={false} transparent opacity={0.9} />
                </mesh>
                {/* Outer Glow Halo */}
                <mesh position={[0, 0.015, 0]}>
                    <sphereGeometry args={[0.015]} />
                    <meshBasicMaterial color="#ff5500" toneMapped={false} transparent opacity={0.3} />
                </mesh>

                <pointLight color="#ffaa00" distance={1} intensity={2} decay={2} />
                <Smoke active={true} position={[0, 0.04, 0]} />
             </group>
          )}
       </group>
       
       {/* Simple Geometry to represent Hand/Fingers holding it (Abstract) */}
       {/* Thumb */}
       <mesh position={[-0.02, 0.05, 0.02]} rotation={[0, 0, -0.5]}>
          <capsuleGeometry args={[0.015, 0.08, 4, 8]} />
          <meshStandardMaterial color="#e0ac69" roughness={0.5} />
       </mesh>
        {/* Fingers */}
       <mesh position={[0.02, 0.05, -0.01]} rotation={[0, 0, 0.5]}>
          <capsuleGeometry args={[0.015, 0.09, 4, 8]} />
          <meshStandardMaterial color="#e0ac69" roughness={0.5} />
       </mesh>
    </group>
  );
};
