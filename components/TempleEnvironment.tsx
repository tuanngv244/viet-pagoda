import React from 'react';
import { Box, Cylinder, useTexture, Plane } from '@react-three/drei';
import * as THREE from 'three';

const Pillar = ({ position }: { position: [number, number, number] }) => (
  <group position={position}>
    {/* Base stone */}
    <Box args={[0.8, 0.4, 0.8]} position={[0, 0.2, 0]}>
      <meshStandardMaterial color="#555" roughness={0.9} />
    </Box>
    {/* Wood Column */}
    <Cylinder args={[0.3, 0.35, 6, 16]} position={[0, 3.2, 0]}>
      <meshStandardMaterial color="#3E2723" roughness={0.7} />
    </Cylinder>
    {/* Top decorative connector */}
    <Box args={[0.9, 0.3, 0.9]} position={[0, 6.2, 0]}>
      <meshStandardMaterial color="#FFD700" metalness={0.6} roughness={0.3} />
    </Box>
  </group>
);

const Lantern = ({ position }: { position: [number, number, number] }) => {
  return (
    <group position={position}>
      {/* String */}
      <Cylinder args={[0.01, 0.01, 1]} position={[0, 0.5, 0]}>
        <meshBasicMaterial color="black" />
      </Cylinder>
      {/* Lantern Body */}
      <mesh position={[0, -0.2, 0]}>
        <dodecahedronGeometry args={[0.3, 0]} />
        <meshStandardMaterial color="#D32F2F" emissive="#FF5252" emissiveIntensity={0.5} />
      </mesh>
      {/* Glow */}
      <pointLight distance={3} intensity={0.5} color="#ffaa00" position={[0, -0.2, 0]} />
    </group>
  );
};

export const TempleEnvironment = () => {
  return (
    <group>
      {/* Ground */}
      <Plane args={[100, 100]} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
        <meshStandardMaterial color="#2d2d2d" roughness={0.8} />
      </Plane>
      
      {/* Stairs leading up to temple main hall */}
      <group position={[0, 0, -8]}>
         {[0, 1, 2].map(i => (
             <Box key={i} args={[12, 0.2, 1]} position={[0, i * 0.2, -i * 1]}>
                 <meshStandardMaterial color="#444" />
             </Box>
         ))}
      </group>

      {/* Main Pillars - Left & Right */}
      <Pillar position={[-4, 0, -5]} />
      <Pillar position={[4, 0, -5]} />
      <Pillar position={[-4, 0, -10]} />
      <Pillar position={[4, 0, -10]} />

      {/* Roof Suggestion (Abstract curved shapes) */}
      <group position={[0, 6.5, -8]} rotation={[0.1, 0, 0]}>
         <Box args={[14, 0.5, 10]}>
            <meshStandardMaterial color="#5D4037" />
         </Box>
         {/* Curved tips */}
         <mesh position={[-7.5, 0.5, 0]} rotation={[0, 0, 0.5]}>
             <boxGeometry args={[2, 0.2, 11]} />
             <meshStandardMaterial color="#8D6E63" />
         </mesh>
         <mesh position={[7.5, 0.5, 0]} rotation={[0, 0, -0.5]}>
             <boxGeometry args={[2, 0.2, 11]} />
             <meshStandardMaterial color="#8D6E63" />
         </mesh>
      </group>

      {/* Hanging Lanterns */}
      <Lantern position={[-3.5, 5, -5]} />
      <Lantern position={[3.5, 5, -5]} />

      {/* Background/Distant trees (Cones) */}
      {Array.from({ length: 15 }).map((_, i) => {
          const x = (Math.random() - 0.5) * 40 + (Math.random() > 0 ? 10 : -10);
          const z = -15 - Math.random() * 20;
          const s = 1 + Math.random();
          return (
              <group key={i} position={[x, 0, z]}>
                  <Cylinder args={[0, 1 * s, 4 * s, 8]} position={[0, 2 * s, 0]}>
                      <meshStandardMaterial color="#1b3b1b" />
                  </Cylinder>
              </group>
          )
      })}
    </group>
  );
};
