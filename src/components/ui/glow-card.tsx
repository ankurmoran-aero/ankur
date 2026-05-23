"use client";

import React, { useRef, useState } from 'react';
import { cn } from '@/lib/utils';

interface GlowCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

export function GlowCard({ children, className, ...props }: GlowCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setCoords({ x, y });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={cn(
        "relative overflow-hidden glass-card",
        className
      )}
      style={{
        // @ts-ignore
        "--mouse-x": `${coords.x}px`,
        // @ts-ignore
        "--mouse-y": `${coords.y}px`,
      }}
      {...props}
    >
      {/* Dynamic radial glow background */}
      <div
        className={cn(
          "absolute inset-0 pointer-events-none transition-opacity duration-500 opacity-0 -z-10",
          isHovered && "opacity-100"
        )}
        style={{
          background: `radial-gradient(
            350px circle at var(--mouse-x, 0px) var(--mouse-y, 0px),
            rgba(255, 59, 59, 0.08),
            transparent 80%
          )`,
        }}
      />
      
      {/* Border glow overlay */}
      <div
        className={cn(
          "absolute inset-0 pointer-events-none transition-opacity duration-500 opacity-0 rounded-[inherit] -z-10",
          isHovered && "opacity-100"
        )}
        style={{
          border: '1px solid rgba(255, 59, 59, 0.25)',
          background: `radial-gradient(
            250px circle at var(--mouse-x, 0px) var(--mouse-y, 0px),
            rgba(255, 59, 59, 0.4),
            transparent 70%
          )`,
          WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
          WebkitMaskComposite: 'xor',
          maskComposite: 'exclude',
        }}
      />
      
      {children}
    </div>
  );
}
