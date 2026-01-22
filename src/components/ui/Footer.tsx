"use client";
import React from 'react';
import { ExternalLink, Network } from 'lucide-react';
import { GradientLogoSVG } from './Logo';

export const Footer = () => {
    return (
        <footer className="py-12 border-t border-white/10 bg-[#020203] relative z-20">
            <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
                <div className="flex items-center gap-3 font-bold text-xl tracking-tighter opacity-80 hover:opacity-100 transition-opacity">
                    <GradientLogoSVG className="w-6 h-6" />
                    <span>GRADIENT</span>
                </div>
                <div className="text-gray-500 text-sm font-mono">
                    © 2024 Gradient AI/ML Community BMSCE.
                </div>
                <div className="flex gap-6">
                    <a href="#" className="p-2 bg-white/5 rounded-full hover:bg-white hover:text-black transition-all duration-300 group">
                        <ExternalLink size={18} className="group-hover:scale-110 transition-transform" />
                    </a>
                    <a href="#" className="p-2 bg-white/5 rounded-full hover:bg-white hover:text-black transition-all duration-300 group">
                        <Network size={18} className="group-hover:scale-110 transition-transform" />
                    </a>
                </div>
            </div>
        </footer>
    );
};