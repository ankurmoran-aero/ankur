
"use client";

import React, { useEffect, useState } from 'react';

export function StarBackground() {
  const [stars, setStars] = useState<
    { id: number; left: string; top: string; size: string; duration: string; delay: string }[]
  >([]);

  useEffect(() => {
    const isMobile = window.innerWidth < 768 || /Mobi|Android/i.test(navigator.userAgent);
    // Much fewer stars — 40 mobile, 80 desktop (was 50 / 150)
    const count = isMobile ? 40 : 80;
    const generated = Array.from({ length: count }).map((_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      size: `${Math.random() * 1.5 + 0.5}px`,
      duration: `${5 + Math.random() * 7}s`,
      delay: `${Math.random() * 6}s`,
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
            // GPU-composited: only opacity changes — zero layout/paint cost
            willChange: 'opacity',
            // @ts-ignore
            '--duration': star.duration,
            animationDelay: star.delay,
          }}
        />
      ))}
    </div>
  );
}
