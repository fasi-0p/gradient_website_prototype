"use client";
import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const TeamMember = ({ name, role, color, index }: any) => (
    <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: index * 0.1 }}
        className="group relative overflow-hidden rounded-sm bg-white/5 transition-all duration-500 aspect-[3/4] flex items-end p-6 border border-white/5 hover:-translate-y-2 hover:shadow-2xl hover:shadow-violet-900/20"
    >
        <div className={`absolute inset-0 bg-gradient-to-t ${color} opacity-0 group-hover:opacity-40 transition-opacity duration-500`}></div>
        <div className="absolute inset-0 bg-gray-800 mix-blend-overlay opacity-50"></div>
        <div className="relative z-10 w-full">
            <div className="w-8 h-1 bg-white mb-4 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-500"></div>
            <h4 className="text-xl font-bold mb-1 transform translate-y-2 group-hover:translate-y-0 transition-transform">{name}</h4>
            <p className="text-xs uppercase tracking-widest text-gray-400 group-hover:text-white transition-colors">{role}</p>
        </div>
    </motion.div>
)

export const TeamPreview = () => (
    <section id="team" className="py-32 px-4">
        <div className="max-w-7xl mx-auto">
            <div className="flex justify-between items-end mb-12">
                <div className="flex flex-col">
                    <span className="text-xs font-mono text-violet-400 mb-2">THE MINDS</span>
                    <h2 className="text-4xl md:text-5xl font-bold tracking-tighter">CORE INTELLECT</h2>
                </div>
                <button className="hidden md:flex items-center gap-2 text-sm uppercase tracking-widest hover:text-violet-400 transition-colors group">
                    View Full Roster <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <TeamMember name="Pranav" role="President" color="from-blue-500 via-blue-900 to-transparent" index={0} />
                <TeamMember name="Aditya" role="Tech Lead" color="from-purple-500 via-purple-900 to-transparent" index={1} />
                <TeamMember name="Sanjana" role="Research Head" color="from-pink-500 via-pink-900 to-transparent" index={2} />
                <TeamMember name="Rahul" role="Operations" color="from-cyan-500 via-cyan-900 to-transparent" index={3} />
            </div>
        </div>
    </section>
)