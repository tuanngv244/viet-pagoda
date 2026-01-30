import React from 'react';
import { Cylinder, Torus } from '@react-three/drei';
import { useStore } from '../store';
import { IncenseState } from '../types';
import { Smoke } from './Smoke';

export const IncenseBurner = () => {
  const { incenseState } = useStore();

  return (
    <group position={[0, 0, -2.5]}>
      {/* Stone Base */}
      <Cylinder args={[0.5, 0.6, 0.8, 8]} position={[0, 0.4, 0]}>
        <meshStandardMaterial color="#666" roughness={0.8} />
      </Cylinder>

      {/* Bronze Bowl */}
      <group position={[0, 0.8, 0]}>
        <Cylinder args={[0.7, 0.5, 0.6, 16]}>
            <meshStandardMaterial color="#b87333" metalness={0.8} roughness={0.4} />
        </Cylinder>
        {/* Rim */}
        <Torus args={[0.7, 0.05, 16, 32]} rotation={[Math.PI / 2, 0, 0]} position={[0, 0.3, 0]}>
            <meshStandardMaterial color="#a06020" metalness={0.9} roughness={0.3} />
        </Torus>
        {/* Sand/Ash inside */}
        <Cylinder args={[0.6, 0.6, 0.1, 16]} position={[0, 0.25, 0]}>
             <meshStandardMaterial color="#888" roughness={1} />
        </Cylinder>
      </group>

      {/* Placed Incense Stick (Visible only when placed) */}
      {incenseState === IncenseState.PLACED && (
          <group position={[0, 1.1, 0]} rotation={[0.2, 0, 0]}>
              <Cylinder args={[0.005, 0.005, 0.5, 8]} position={[0, 0.25, 0]}>
                   <meshStandardMaterial color="#8d6e63" />
              </Cylinder>
              <mesh position={[0, 0.5, 0]}>
                  <sphereGeometry args={[0.01]} />
                  <meshBasicMaterial color="#ff4400" />
              </mesh>
              {/* Smoke rising from burner */}
              <Smoke active={true} position={[0, 0.5, 0]} />
              
              {/* Point light for ember */}
              <pointLight position={[0, 0.5, 0]} color="#ff4400" intensity={0.5} distance={1} decay={2} />
          </group>
      )}
      
      {/* Some pre-existing burnt incense stumps for realism */}
       <group position={[0.1, 1.05, 0.1]} rotation={[-0.1, 0.4, 0]}>
            <Cylinder args={[0.005, 0.005, 0.1]} position={[0, 0.05, 0]}>
                <meshStandardMaterial color="#333" />
            </Cylinder>
       </group>
       <group position={[-0.15, 1.05, -0.05]} rotation={[0.1, -0.2, 0]}>
            <Cylinder args={[0.005, 0.005, 0.15]} position={[0, 0.075, 0]}>
                <meshStandardMaterial color="#333" />
            </Cylinder>
       </group>
    </group>
  );
};
