import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useStore } from '../store';
import { IncenseState } from '../types';

export const UI = () => {
  const { incenseState, setIncenseState, audioEnabled, toggleAudio } = useStore();

  const handleAction = () => {
    switch (incenseState) {
      case IncenseState.IDLE:
        setIncenseState(IncenseState.HOLDING);
        break;
      case IncenseState.HOLDING:
        setIncenseState(IncenseState.LIT);
        break;
      case IncenseState.LIT:
        setIncenseState(IncenseState.PLACED);
        break;
      case IncenseState.PLACED:
        // Reset or just stay? Let's allow reset after a while or reload.
        // For now, loop back to idle after a long delay or manual click?
        // Let's just disable button.
        break;
    }
  };

  const getButtonText = () => {
    switch (incenseState) {
      case IncenseState.IDLE: return "Cầm nén nhang";
      case IncenseState.HOLDING: return "Châm lửa";
      case IncenseState.LIT: return "Dâng hương";
      case IncenseState.PLACED: return "Đã dâng hương";
    }
  };

  const getSubText = () => {
    switch (incenseState) {
      case IncenseState.IDLE: return "Hãy tịnh tâm trước khi bước vào.";
      case IncenseState.HOLDING: return "Một nén tâm hương, gửi lòng thành kính.";
      case IncenseState.LIT: return "Nguyện cầu bình an.";
      case IncenseState.PLACED: return "Lời nguyện cầu đã được gửi đi.";
    }
  };

  return (
    <div className="absolute inset-0 pointer-events-none z-10 flex flex-col justify-between p-8 md:p-12 text-[#eaddcf]">
      
      {/* Header / Title */}
      <motion.header 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 2 }}
        className="text-center md:text-left"
      >
        <h1 className="text-2xl md:text-3xl font-serif tracking-widest uppercase opacity-80">Chùa Việt</h1>
        <p className="text-xs tracking-[0.3em] mt-2 opacity-50 uppercase">Virtual Temple Experience</p>
      </motion.header>

      {/* Audio Toggle */}
      <div className="absolute top-8 right-8 pointer-events-auto cursor-pointer" onClick={toggleAudio}>
         <motion.div animate={{ opacity: audioEnabled ? 1 : 0.5 }}>
            {audioEnabled ? (
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.114 5.636a9 9 0 010 12.728M16.463 8.288a5.25 5.25 0 010 7.424M6.75 8.25l4.72-4.72a.75.75 0 011.28.53v15.88a.75.75 0 01-1.28.53l-4.72-4.72H4.51c-.88 0-1.704-.507-1.938-1.354A9.01 9.01 0 012.25 12c0-.83.112-1.633.322-2.396C2.806 8.756 3.63 8.25 4.51 8.25H6.75z" />
                </svg>
            ) : (
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 9.75L19.5 12m0 0l2.25 2.25M19.5 12l2.25-2.25M19.5 12l-2.25 2.25m-10.5-6l4.72-4.72a.75.75 0 011.28.53v15.88a.75.75 0 01-1.28.53l-4.72-4.72H4.51c-.88 0-1.704-.507-1.938-1.354A9.01 9.01 0 012.25 12c0-.83.112-1.633.322-2.396C2.806 8.756 3.63 8.25 4.51 8.25H6.75z" />
                </svg>
            )}
         </motion.div>
      </div>

      {/* Main Interaction Area */}
      <div className="flex flex-col items-center justify-end flex-grow pb-12 space-y-6">
        
        <AnimatePresence mode='wait'>
            <motion.p 
              key={getSubText()}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 0.8, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="text-sm md:text-base font-serif italic tracking-wide text-center max-w-md"
            >
              {getSubText()}
            </motion.p>
        </AnimatePresence>

        {incenseState !== IncenseState.PLACED ? (
          <motion.button
            whileHover={{ scale: 1.05, backgroundColor: 'rgba(255,255,255,0.1)' }}
            whileTap={{ scale: 0.95 }}
            onClick={handleAction}
            className="pointer-events-auto border border-[#eaddcf] border-opacity-30 px-8 py-3 rounded-sm text-[#eaddcf] uppercase tracking-[0.2em] text-xs md:text-sm font-semibold transition-colors duration-500 hover:border-opacity-80 backdrop-blur-sm bg-black/20"
          >
            {getButtonText()}
          </motion.button>
        ) : (
            <motion.div 
                initial={{opacity: 0}} animate={{opacity: 1}} transition={{delay: 1}}
                className="text-[#eaddcf] uppercase tracking-[0.2em] text-xs opacity-50"
            >
                ~ Nam Mô A Di Đà Phật ~
            </motion.div>
        )}
      </div>

      {/* Footer / Credits */}
      <footer className="w-full flex justify-between items-end opacity-30 text-[10px] md:text-xs uppercase tracking-widest">
        <span>WebVR Experience</span>
        <span>Scroll to explore</span>
      </footer>
    </div>
  );
};
