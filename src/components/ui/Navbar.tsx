"use client";
import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { GradientLogoSVG } from './Logo';

export const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);
    
    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 50);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <motion.nav 
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 1, duration: 0.8 }}
            className={`fixed top-0 left-0 right-0 z-40 px-6 py-4 flex justify-between items-center transition-all duration-500 ${scrolled ? 'bg-black/80 backdrop-blur-md border-b border-white/5 py-4' : 'py-6'}`}
        >
            <div className="flex items-center gap-3 font-bold text-xl tracking-tighter cursor-pointer group">
                <GradientLogoSVG className="w-8 h-8 group-hover:scale-110 transition-transform duration-300" />
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400 group-hover:to-white transition-all">GRADIENT</span>
            </div>
            <div className="hidden md:flex gap-8 text-sm font-medium tracking-wide">
                {['Mission', 'Events', 'Projects', 'Team', 'Join'].map((item) => (
                    <a key={item} href={`#${item.toLowerCase()}`} className="relative text-gray-400 hover:text-white transition-colors uppercase text-xs tracking-widest group">
                        {item}
                        <span className="absolute -bottom-1 left-0 w-0 h-px bg-violet-500 transition-all group-hover:w-full" />
                    </a>
                ))}
            </div>
            <button className="hidden md:block px-5 py-2 border border-white/20 bg-white/5 backdrop-blur-sm rounded-sm text-xs font-bold uppercase tracking-widest hover:bg-white hover:text-black transition-all duration-300 hover:scale-105 active:scale-95">
                Access Terminal
            </button>
        </motion.nav>
    )
}