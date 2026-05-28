'use client';

import { useEffect, useState } from 'react';

export default function CustomCursor() {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isPointer, setIsPointer] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    // Check if device is mobile
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768 || 'ontouchstart' in window);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);

    const updatePosition = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });

      const target = e.target as HTMLElement;
      setIsPointer(
        window.getComputedStyle(target).cursor === 'pointer' ||
        target.tagName === 'A' ||
        target.tagName === 'BUTTON'
      );
    };

    window.addEventListener('mousemove', updatePosition);

    return () => {
      window.removeEventListener('mousemove', updatePosition);
      window.removeEventListener('resize', checkMobile);
    };
  }, []);

  // Don't render on mobile devices
  if (isMobile) {
    return null;
  }

  return (
    <>
      {/* Cursor pointer arrow shape */}
      <div
        className="fixed pointer-events-none z-9999 transition-transform duration-75"
        style={{
          left: `${position.x}px`,
          top: `${position.y}px`,
          transform: isPointer ? 'translate(-50%, -50%) scale(1.3)' : 'translate(-2px, -2px)',
        }}
      >
        <svg 
          width="24" 
          height="24" 
          viewBox="0 0 24 24" 
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
          className="drop-shadow-[0_0_8px_rgba(59,130,246,0.8)]"
        >
          <path 
            d="M3 3L10.07 19.97L12.58 12.58L19.97 10.07L3 3Z" 
            fill="#3B82F6"
            stroke="#60A5FA" 
            strokeWidth="1"
            strokeLinejoin="round"
          />
        </svg>
      </div>
      
      {/* Glow effect - biru saja */}
      <div
        className="fixed pointer-events-none z-9998"
        style={{
          left: `${position.x}px`,
          top: `${position.y}px`,
          transform: 'translate(-50%, -50%)',
        }}
      >
        <div
          className={`transition-all duration-200 bg-blue-500 rounded-full blur-xl opacity-30 ${
            isPointer ? 'w-16 h-16' : 'w-8 h-8'
          }`}
        ></div>
      </div>
    </>
  );
}
