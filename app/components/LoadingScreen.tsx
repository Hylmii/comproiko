'use client';

import { useEffect, useState } from 'react';

export default function LoadingScreen() {
  const [stage, setStage] = useState(0);
  const [isExiting, setIsExiting] = useState(false);
  const [isHidden, setIsHidden] = useState(false);

  useEffect(() => {
    // Stage 1: Show IKODIO with fade in
    const timer1 = setTimeout(() => setStage(1), 300);
    
    // Stage 2: Fade out IKODIO, fade in Limitless Innovation
    const timer2 = setTimeout(() => setStage(2), 2000);
    
    // Stage 3: Start exit animation
    const timer3 = setTimeout(() => {
      setStage(3);
      setIsExiting(true);
    }, 3500);
    
    // Stage 4: Hide the loading screen completely
    const timer4 = setTimeout(() => {
      setIsHidden(true);
      sessionStorage.setItem('hasShownLoading', 'true');
    }, 4500);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
      clearTimeout(timer4);
    };
  }, []);

  if (isHidden) return null;

  return (
    <div 
      className={`fixed inset-0 z-[9999] bg-black flex items-center justify-center transition-opacity duration-1000 ${
        isExiting ? 'opacity-0' : 'opacity-100'
      }`}
    >
      <div className="relative">
        {/* Ikodio - Large Text with smooth fade and scale */}
        <div
          className={`transition-all duration-1000 ease-in-out ${
            stage >= 1 && stage < 2 ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
          }`}
        >
          <h1 className="text-7xl md:text-9xl font-bold text-white tracking-wider leading-none">
            IKODIO
          </h1>
        </div>

        {/* Limitless Innovation - Smaller Text with smooth fade */}
        <div
          className={`transition-all duration-1000 ease-in-out absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 ${
            stage >= 2 && stage < 3 ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <p className="text-base md:text-xl text-white tracking-[0.3em] font-light whitespace-nowrap">
            Limitless Innovation
          </p>
        </div>
      </div>
    </div>
  );
}
