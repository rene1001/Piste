import { motion } from 'motion/react';
import { useInView } from 'motion/react';
import { useRef, useEffect, useState } from 'react';
import React from 'react';

interface StatCounterProps {
  value: number;
  label: string;
  unit?: string;
  icon?: React.ReactNode;
  suffix?: string;
}

export default function StatCounter({ value, label, unit, icon, suffix = '' }: StatCounterProps) {
  const [currentValue, setCurrentValue] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const end = value;
      const duration = 2000;
      const increment = end / (duration / 16);
      
      const timer = setInterval(() => {
        start += increment;
        if (start >= end) {
          setCurrentValue(end);
          clearInterval(timer);
        } else {
          setCurrentValue(Math.floor(start));
        }
      }, 16);
      return () => clearInterval(timer);
    }
  }, [isInView, value]);

  return (
    <div ref={ref} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center space-x-4">
      {icon && (
        <div className="w-12 h-12 bg-piste-gray rounded-xl flex items-center justify-center text-piste-green">
          {icon}
        </div>
      )}
      <div>
        <div className="flex items-baseline space-x-1">
          <span className="text-3xl font-black text-slate-800 tabular-nums">
            {currentValue.toLocaleString()}
          </span>
          {unit && <span className="text-sm font-bold text-slate-400 uppercase">{unit}</span>}
          {suffix && <span className="text-xl font-bold text-piste-green">{suffix}</span>}
        </div>
        <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">{label}</p>
      </div>
    </div>
  );
}
