/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useMemo } from 'react';

interface FloatingBubble {
  id: number;
  left: string;
  size: string;
  delay: string;
  animationClass: string;
}

export default function BackgroundPhysics() {
  // Generate a fixed set of floating ambient bubble metadata for background
  const ambientBubbles = useMemo(() => {
    const bubbles: FloatingBubble[] = [];
    const sizes = ['w-2 h-2', 'w-3 h-3', 'w-4 h-4', 'w-5 h-5', 'w-6 h-6'];
    const animations = ['bg-bubble-slow', 'bg-bubble-medium', 'bg-bubble-fast'];
    
    for (let index = 0; index < 15; index++) {
      const sizeIndex = Math.floor(Math.random() * sizes.length);
      const animIndex = Math.floor(Math.random() * animations.length);
      const leftPercent = `${5 + Math.random() * 90}%`;
      const delaySec = `${Math.random() * 8}s`;
      
      bubbles.push({
        id: index,
        left: leftPercent,
        size: sizes[sizeIndex],
        delay: delaySec,
        animationClass: animations[animIndex],
      });
    }
    return bubbles;
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {/* Deep liquid backdrop colors */}
      <div className="absolute inset-0 bg-radial-[circle_at_bottom] from-indigo-950 via-slate-900 to-slate-950 opacity-100" />
      
      {/* Subtle fluid wave glowing blobs */}
      <div className="absolute bottom-[-10%] left-[20%] w-[60vw] h-[60vw] bg-indigo-500/10 rounded-full filter blur-[120px]" />
      <div className="absolute top-[10%] right-[10%] w-[40vw] h-[40vw] bg-cyan-500/5 rounded-full filter blur-[100px]" />
      <div className="absolute bottom-[30%] right-[15%] w-[35vw] h-[35vw] bg-blue-600/5 rounded-full filter blur-[90px]" />

      {/* Atmospheric liquid grid texture */}
      <div className="absolute inset-0 water-noise opacity-30" />

      {/* Riser Bubbles */}
      {ambientBubbles.map((bubble) => (
        <div
          key={bubble.id}
          className={`absolute bottom-0 rounded-full bg-linear-to-tr from-cyan-400/20 to-white/10 border border-white/15 shadow-inner backdrop-blur-xs ${bubble.animationClass}`}
          style={{
            left: bubble.left,
            width: bubble.size.split(' ')[0] === 'w-2' ? '8px' : bubble.size.split(' ')[0] === 'w-3' ? '12px' : bubble.size.split(' ')[0] === 'w-4' ? '16px' : bubble.size.split(' ')[0] === 'w-5' ? '20px' : '24px',
            height: bubble.size.split(' ')[0] === 'w-2' ? '8px' : bubble.size.split(' ')[0] === 'w-3' ? '12px' : bubble.size.split(' ')[0] === 'w-4' ? '16px' : bubble.size.split(' ')[0] === 'w-5' ? '20px' : '24px',
            animationDelay: bubble.delay,
          }}
        />
      ))}
    </div>
  );
}
