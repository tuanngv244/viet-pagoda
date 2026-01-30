import React, { useEffect, useRef } from 'react';
import { useStore } from '../store';
import { IncenseState } from '../types';

export const AudioPlayer = () => {
  const { audioEnabled, incenseState } = useStore();
  
  // Refs for audio elements
  const ambienceRef = useRef<HTMLAudioElement | null>(null);
  const bellRef = useRef<HTMLAudioElement | null>(null);
  const fireRef = useRef<HTMLAudioElement | null>(null);

  // Initialize audio
  useEffect(() => {
    // Placeholder sounds - In a real app these would be local assets or hosted files
    ambienceRef.current = new Audio('https://cdn.pixabay.com/audio/2022/07/04/audio_3497d09392.mp3'); // Wind/Nature
    ambienceRef.current.loop = true;
    ambienceRef.current.volume = 0.3;

    bellRef.current = new Audio('https://cdn.pixabay.com/audio/2021/08/04/audio_12b2361138.mp3'); // Temple Bell
    bellRef.current.volume = 0.4;

    fireRef.current = new Audio('https://cdn.pixabay.com/audio/2022/03/10/audio_c92b2d0758.mp3'); // Fire crackle
    fireRef.current.loop = true;
    fireRef.current.volume = 0.5;

    return () => {
      ambienceRef.current?.pause();
      fireRef.current?.pause();
      bellRef.current?.pause();
    };
  }, []);

  // Handle Play/Pause Global
  useEffect(() => {
    if (audioEnabled) {
      ambienceRef.current?.play().catch(e => console.log("Audio autoplay blocked", e));
      
      // Random bell intervals
      const playBell = () => {
         if (Math.random() > 0.6 && bellRef.current) {
             bellRef.current.currentTime = 0;
             bellRef.current.play().catch(() => {});
         }
         if(audioEnabled) setTimeout(playBell, 8000 + Math.random() * 10000);
      };
      playBell();

    } else {
      ambienceRef.current?.pause();
      fireRef.current?.pause();
    }
  }, [audioEnabled]);

  // Handle Interaction Sounds
  useEffect(() => {
    if (!audioEnabled) return;

    if (incenseState === IncenseState.LIT) {
      fireRef.current?.play().catch(() => {});
    } 
    
    if (incenseState === IncenseState.PLACED) {
      // Play a bell chime on placement
       if (bellRef.current) {
         bellRef.current.currentTime = 0;
         bellRef.current.play().catch(() => {});
       }
       // Fire sound continues as smoke continues
    }

  }, [incenseState, audioEnabled]);

  return null; // Logic only
};
