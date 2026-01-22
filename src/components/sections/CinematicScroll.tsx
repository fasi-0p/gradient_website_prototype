"use client";
import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { GradientLogoSVG } from '../ui/Logo';

export const CinematicScroll = () => {
    const ref = useRef<HTMLElement>(null);
    const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
    
    // Sequence timing
    const opacity1 = useTransform(scrollYProgress, [0, 0.15, 0.25], [0, 1, 0]);
    const opacity2 = useTransform(scrollYProgress, [0.25, 0.4, 0.5], [0, 1, 0]);
    const opacity3 = useTransform(scrollYProgress, [0.5, 0.65, 0.75], [0, 1, 0]);
    const opacity4 = useTransform(scrollYProgress, [0.75, 0.85, 1], [0, 1, 1]);
    
    return (
        <section ref={ref} className="relative h-[600vh] z-10 pointer-events-none">
            <div className="sticky top-0 h-screen flex flex-col items-center justify-center overflow-hidden">
                <motion.div style={{ opacity: opacity1 }} className="absolute flex flex-col items-center text-center">
                    <h2 className="text-7xl md:text-9xl font-bold tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white to-transparent">ACCELERATE</h2>
                    <p className="text-sm md:text-xl font-mono text-gray-400 mt-4 tracking-widest uppercase">Pushing boundaries</p>
                </motion.div>
                
                <motion.div style={{ opacity: opacity2 }} className="absolute flex flex-col items-center text-center">
                    <h2 className="text-7xl md:text-9xl font-bold tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white to-transparent">THE</h2>
                    <p className="text-sm md:text-xl font-mono text-gray-400 mt-4 tracking-widest uppercase">Bridging Reality</p>
                </motion.div>
                
                <motion.div style={{ opacity: opacity3 }} className="absolute flex flex-col items-center text-center">
                    <h2 className="text-7xl md:text-9xl font-bold tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-violet-400 to-cyan-400">FUTURE</h2>
                    <p className="text-sm md:text-xl font-mono text-gray-400 mt-4 tracking-widest uppercase">Next Gen Intelligence</p>
                </motion.div>
                
                <motion.div style={{ opacity: opacity4 }} className="absolute flex flex-col items-center gap-8">
                    <motion.div 
                        initial={{ scale: 0.5, opacity: 0 }}
                        whileInView={{ scale: 1, opacity: 1 }}
                        transition={{ duration: 1.5 }}
                        className="relative w-48 h-48 md:w-64 md:h-64 mb-8"
                    >
                        <div className="absolute inset-0 bg-violet-500 blur-[100px] opacity-30 rounded-full animate-pulse" />
                        <GradientLogoSVG className="w-full h-full drop-shadow-[0_0_50px_rgba(139,92,246,0.6)]" />
                    </motion.div>
                    
                    <h2 className="text-6xl md:text-8xl font-bold tracking-tighter text-white mb-4">GRADIENT</h2>
                    <div className="flex items-center gap-4">
                        <div className="h-px w-12 bg-gray-500" />
                        <span className="text-sm font-mono tracking-[0.3em] text-gray-400">PROTOCOL ONLINE</span>
                        <div className="h-px w-12 bg-gray-500" />
                    </div>
                </motion.div>
            </div>
        </section>
    )
}