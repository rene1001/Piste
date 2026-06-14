import { useState, useRef, useEffect } from 'react';
import React from 'react';

interface BeforeAfterSliderProps {
  before: string;
  after: string;
  labelBefore?: string;
  labelAfter?: string;
}

export default function BeforeAfterSlider({ before, after, labelBefore = 'Avant', labelAfter = 'Réalisé' }: BeforeAfterSliderProps) {
  const [sliderPos, setSliderPos] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = (e: React.MouseEvent | React.TouchEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = 'touches' in e ? e.touches[0].clientX : (e as React.MouseEvent).clientX;
    const position = ((x - rect.left) / rect.width) * 100;
    setSliderPos(Math.max(0, Math.min(100, position)));
  };

  return (
    <div 
      ref={containerRef}
      className="relative w-full aspect-video rounded-3xl overflow-hidden select-none cursor-ew-resize group"
      onMouseMove={handleMove}
      onTouchMove={handleMove}
    >
      {/* After Image (Background) */}
      <img src={after} alt={labelAfter} className="absolute inset-0 w-full h-full object-cover" />
      
      {/* Before Image (Foreground with Clip) */}
      <div 
        className="absolute inset-0 w-full h-full overflow-hidden" 
        style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
      >
        <img src={before} alt={labelBefore} className="absolute inset-0 w-full h-full object-cover" />
      </div>

      {/* Slider Divider */}
      <div 
        className="absolute inset-y-0 w-1 bg-white shadow-[0_0_15px_rgba(0,0,0,0.5)] z-10 pointer-events-none"
        style={{ left: `${sliderPos}%` }}
      >
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg border-2 border-piste-green">
          <div className="flex space-x-1">
            <div className="w-1 h-3 bg-piste-green rounded-full"></div>
            <div className="w-1 h-3 bg-piste-green rounded-full"></div>
          </div>
        </div>
      </div>

      {/* Labels */}
      <div className="absolute top-4 left-4 bg-black/50 backdrop-blur-md text-white text-[10px] font-bold px-3 py-1.5 rounded-full uppercase tracking-widest z-20 pointer-events-none">
        {labelBefore}
      </div>
      <div className="absolute top-4 right-4 bg-piste-green/80 backdrop-blur-md text-white text-[10px] font-bold px-3 py-1.5 rounded-full uppercase tracking-widest z-20 pointer-events-none">
        {labelAfter}
      </div>
    </div>
  );
}
