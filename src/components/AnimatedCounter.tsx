'use client';

import { useEffect, useState, useRef } from 'react';
import { useInView } from 'framer-motion';

interface AnimatedCounterProps {
  value: string; // e.g. "92%", "10+", "2+ Years"
  label: string;
}

export default function AnimatedCounter({ value, label }: AnimatedCounterProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });
  const [displayValue, setDisplayValue] = useState<string>('0');

  useEffect(() => {
    if (!isInView) return;

    // Parse numeric part and suffix/prefix
    const numericMatch = value.match(/(\d+)/);
    if (!numericMatch) {
      setDisplayValue(value);
      return;
    }

    const targetNum = parseInt(numericMatch[0], 10);
    const prefix = value.substring(0, numericMatch.index);
    const suffix = value.substring((numericMatch.index || 0) + numericMatch[0].length);

    let start = 0;
    const duration = 1500; // ms
    const stepTime = 30; // ms
    const totalSteps = Math.ceil(duration / stepTime);
    const stepIncrement = targetNum / totalSteps;

    const timer = setInterval(() => {
      start += stepIncrement;
      if (start >= targetNum) {
        setDisplayValue(`${prefix}${targetNum}${suffix}`);
        clearInterval(timer);
      } else {
        setDisplayValue(`${prefix}${Math.floor(start)}${suffix}`);
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [isInView, value]);

  return (
    <div ref={ref} className="text-center p-4 glass-card rounded-2xl border border-white/10 hover:border-sky-500/30 transition-all duration-300">
      <div className="text-3xl md:text-4xl font-extrabold gradient-text tracking-tight mb-1">
        {displayValue}
      </div>
      <div className="text-xs md:text-sm text-slate-400 font-medium tracking-wide uppercase">
        {label}
      </div>
    </div>
  );
}
