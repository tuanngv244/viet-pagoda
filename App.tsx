import React, { Suspense, useState, useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import { Loader } from '@react-three/drei';
import { EffectComposer, Noise, Vignette, Bloom } from '@react-three/postprocessing';
import { Scene } from './components/Scene';
import { UI } from './components/UI';
import { AudioPlayer } from './components/AudioPlayer';

const App = () => {
  const [started, setStarted] = useState(false);

  return (
    <>
      <div className="relative w-full h-screen bg-[#100c08]">
        <Canvas
          shadows
          dpr={[1, 2]}
          camera={{ position: [0, 1.65, 4], fov: 45 }}
          gl={{ antialias: false, toneMappingExposure: 1.2 }}
        >
          <Suspense fallback={null}>
            <Scene />
            
            <EffectComposer disableNormalPass>
              <Noise opacity={0.05} />
              <Vignette eskil={false} offset={0.1} darkness={1.1} />
              <Bloom luminanceThreshold={1} intensity={1.5} levels={9} mipmapBlur />
            </EffectComposer>

          </Suspense>
        </Canvas>
        
        {/* React Suspense Loader overlay */}
        <Loader 
          containerStyles={{ background: '#100c08' }} 
          innerStyles={{ width: '200px', height: '2px', background: '#333' }}
          barStyles={{ height: '2px', background: '#eaddcf' }}
          dataStyles={{ color: '#eaddcf', fontFamily: 'serif', fontSize: '12px', textTransform: 'uppercase', letterSpacing: '0.2em' }}
        />

        {/* UI Overlay */}
        <UI />
        
        {/* Audio Logic */}
        <AudioPlayer />
      </div>
    </>
  );
};

export default App;
