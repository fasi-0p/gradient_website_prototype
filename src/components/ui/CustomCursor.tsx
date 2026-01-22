"use client";
import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export const CustomCursor = () => {
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
    const [isHovering, setIsHovering] = useState(false);
  
    useEffect(() => {
      const updateMousePosition = (e: MouseEvent) => setMousePosition({ x: e.clientX, y: e.clientY });
      
      const handleMouseOver = (e: MouseEvent) => {
          const target = e.target as HTMLElement;
          if (target.tagName === 'BUTTON' || target.tagName === 'A' || target.closest('button') || target.closest('.group')) {
              setIsHovering(true);
          } else {
              setIsHovering(false);
          }
      }
      
      window.addEventListener('mousemove', updateMousePosition);
      window.addEventListener('mouseover', handleMouseOver);
      return () => {
          window.removeEventListener('mousemove', updateMousePosition);
          window.removeEventListener('mouseover', handleMouseOver);
      }
    }, []);
  
    return (
      <motion.div
        className="fixed top-0 left-0 w-6 h-6 border border-white rounded-full pointer-events-none z-50 mix-blend-difference hidden md:block"
        animate={{
          x: mousePosition.x - 12,
          y: mousePosition.y - 12,
          scale: isHovering ? 2.5 : 1,
          backgroundColor: isHovering ? "rgba(255,255,255,0.9)" : "transparent",
          borderColor: isHovering ? "transparent" : "white"
        }}
        transition={{ type: "spring", stiffness: 150, damping: 15, mass: 0.1 }}
      >
          {!isHovering && <div className="absolute top-1/2 left-1/2 w-1 h-1 bg-white rounded-full transform -translate-x-1/2 -translate-y-1/2" />}
      </motion.div>
    );
};