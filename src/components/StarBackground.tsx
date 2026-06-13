"use client";

import React, { useEffect, useState } from 'react';

export function StarBackground() {
  const [stars, setStars] = useState<
    { id: number; left: string; top: string; size: string; duration: string; delay: string }[]
  >([]);

  useEffect(() => {
    const isMobile = window.innerWidth < 768 || /Mobi|Android/i.test(navigator.userAgent);
    // Reduced counts: 30 mobile, 55 desktop — enough for aesthetics, low GPU cost
    const count = isMobile ? 30 : 55;
    // Pre-group delays so stars animate in staggered batches, not all at once
    const generated = Array.from({ length: count }).map((_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      size: `${Math.random() * 1.2 + 0.4}px`,
      // Longer base duration = less CPU cycles per second
      duration: `${7 + Math.random() * 8}s`,
      // Spread delays across full duration so no burst of simultaneous paints
      delay: `${(i / count) * 10 + Math.random() * 2}s`,
    }));
    setStars(generated);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden" aria-hidden="true">
      {stars.map((star) => (
        <div
          key={star.id}
          className="star"
          style={{
            left: star.left,
            top: star.top,
            width: star.size,
            height: star.size,
            // Only apply will-change to first 20 stars to avoid GPU memory bloat
            willChange: star.id < 20 ? 'opacity' : 'auto',
            // @ts-ignore
            '--duration': star.duration,
            animationDelay: star.delay,
          }}
        />
      ))}
    </div>
  );
}
