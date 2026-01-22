import React from 'react';

export const GradientLogoSVG = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="paint0_linear" x1="0" y1="0" x2="100" y2="100" gradientUnits="userSpaceOnUse">
        <stop stopColor="#8B5CF6" />
        <stop offset="1" stopColor="#06B6D4" />
      </linearGradient>
      <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur stdDeviation="5" result="coloredBlur"/>
        <feMerge>
          <feMergeNode in="coloredBlur"/>
          <feMergeNode in="SourceGraphic"/>
        </feMerge>
      </filter>
    </defs>
    
    <g filter="url(#glow)">
      <circle cx="50" cy="50" r="45" stroke="url(#paint0_linear)" strokeWidth="4" opacity="0.8" />
      <path d="M50 25V75" stroke="white" strokeWidth="6" strokeLinecap="round" />
      <path d="M25 50H75" stroke="white" strokeWidth="6" strokeLinecap="round" />
      <circle cx="50" cy="50" r="15" fill="white" />
    </g>
  </svg>
);