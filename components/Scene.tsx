import React, { useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { ScrollControls, useScroll, Environment, Float } from '@react-three/drei';
import * as THREE from 'three';
import { useStore } from '../store';
import { TempleEnvironment } from './TempleEnvironment';
import { IncenseBurner } from './IncenseBurner';
import { PlayerHands } from './PlayerHands';
import { IncenseState } from '../types';

const CameraRig = () => {
  const scroll = useScroll();
  const camera = useThree((state) => state.camera);
  const { setScrollProgress, incenseState } = useStore();
  
  // Ref to track smoothed values
  const posRef = useRef(new THREE.Vector3(0, 1.65, 4));
  
  useFrame((state, delta) => {
    // Sync scroll to store
    const r1 = scroll.range(0, 1); // 0 to 1
    setScrollProgress(r1);

    // Camera Movement
    // Idle state: Z = 4
    // Looking closely at burner state: Z = 0.5
    
    // If we are placing the incense, we force the camera close
    const targetZ = incenseState === IncenseState.PLACED ? -1.0 : 4 - (r1 * 3.5);
    const targetY = incenseState === IncenseState.PLACED ? 1.4 : 1.65;
    
    // Smooth damp
    posRef.current.z = THREE.MathUtils.lerp(posRef.current.z, targetZ, delta * 2);
    posRef.current.y = THREE.MathUtils.lerp(posRef.current.y, targetY, delta * 2);

    // Apply "Head bob" / Breathing
    const t = state.clock.elapsedTime;
    const breatheY = Math.sin(t * 0.5) * 0.02;
    const breatheX = Math.cos(t * 0.3) * 0.01;

    camera.position.set(
      posRef.current.x + breatheX,
      posRef.current.y + breatheY,
      posRef.current.z
    );

    // Look at target
    // We look slightly down at the burner (0, 0.8, -2.5)
    // Interpolate lookAt point
    const lookTarget = new THREE.Vector3(0, 1.0, -5); // Looking at temple door
    const closeLookTarget = new THREE.Vector3(0, 0.8, -2.5); // Looking at burner
    
    // Mix look target based on scroll
    lookTarget.lerp(closeLookTarget, r1 * 0.8);
    
    camera.lookAt(lookTarget);
  });

  return (
      <group>
          {/* We attach hands to the camera logic conceptually, but render them in scene.
              Wait, if we put hands inside the camera group, they lock to screen.
              Let's float them in front of camera manually or use createPortal. 
              Actually, simply parenting PlayerHands to the camera object is tricky in R3F declaratively without 'createPortal'.
              
              Easier approach: Update PlayerHands position in its own useFrame to match camera + offset.
          */}
          <PlayerHandsWrapper camera={camera} />
      </group>
  );
};

// Wrapper to sync hands to camera
const PlayerHandsWrapper = ({ camera }: { camera: THREE.Camera }) => {
    const group = useRef<THREE.Group>(null);
    useFrame(() => {
        if(group.current) {
            group.current.position.copy(camera.position);
            group.current.quaternion.copy(camera.quaternion);
        }
    });
    return (
        <group ref={group}>
            <PlayerHands />
        </group>
    )
}

export const Scene = () => {
  return (
    <>
      <color attach="background" args={['#100c08']} />
      <fog attach="fog" args={['#100c08', 2, 15]} />

      {/* Lighting */}
      <ambientLight intensity={0.2} color="#bba" />
      <directionalLight 
        position={[10, 10, 5]} 
        intensity={1.5} 
        color="#ffaa55" 
        castShadow 
        shadow-bias={-0.0001}
      />
      {/* Rim light from temple interior */}
      <spotLight position={[0, 5, -10]} intensity={2} color="#ffaa00" distance={20} angle={1} penumbra={1} />

      <Environment preset="sunset" blur={0.8} background={false} />

      <ScrollControls pages={2} damping={0.3}>
         <CameraRig />
         <TempleEnvironment />
         <IncenseBurner />
      </ScrollControls>
    </>
  );
};
