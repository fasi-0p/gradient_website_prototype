"use client";
import React from 'react';
import { motion } from 'framer-motion';

const Stat = ({ label, value, index }: { label: string, value: string, index: number }) => (
    <motion.div 
        initial={{ opacity: 0, scale: 0.5 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ delay: index * 0.1, type: "spring", stiffness: 100 }}
        className="text-center p-6 border border-white/5 rounded-2xl bg-white/[0.01] hover:bg-white/5 transition-colors"
    >
        <div className="text-5xl md:text-7xl font-bold tracking-tighter mb-2 bg-gradient-to-b from-white to-gray-600 bg-clip-text text-transparent">
            {value}
        </div>
        <div className="text-xs uppercase tracking-widest text-violet-400 font-medium">{label}</div>
    </motion.div>
)

export const StatsSection = () => (
    <section className="py-20 border-y border-white/5 bg-white/[0.02] backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-12">
                <Stat value="50+" label="Active Members" index={0} />
                <Stat value="12" label="Major Events" index={1} />
                <Stat value="3" label="Research Papers" index={2} />
                <Stat value="100%" label="Dedication" index={3} />
            </div>
        </div>
    </section>
)