"use client";
import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const TimelineItem = ({ year, title, desc, align = 'left', index }: any) => (
    <div className={`flex ${align === 'right' ? 'flex-row-reverse' : ''} items-center justify-between w-full mb-12 relative group`}>
        <motion.div 
            initial={{ opacity: 0, x: align === 'left' ? -50 : 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: index * 0.2 }}
            className={`w-5/12 ${align === 'right' ? 'text-right' : 'text-left'} relative z-10`}
        >
            <span className="text-xs font-mono text-cyan-400 mb-2 block tracking-widest">{year}</span>
            <h4 className="text-2xl font-bold mb-2 group-hover:text-violet-300 transition-colors">{title}</h4>
            <p className="text-gray-400 text-sm leading-relaxed">{desc}</p>
        </motion.div>
        
        <div className="w-2/12 flex justify-center relative">
            <motion.div 
                initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: index * 0.2 + 0.3, type: "spring" }}
                className="w-4 h-4 bg-[#030305] border-2 border-violet-500 rounded-full z-10 relative group-hover:scale-150 group-hover:bg-white transition-all duration-300"
            >
                <div className="absolute inset-0 bg-violet-500 blur-md opacity-50 group-hover:opacity-100"></div>
            </motion.div>
        </div>
        
        <div className="w-5/12"></div>
    </div>
)

export const EventsTimeline = () => {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
    const scaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

    return (
        <section id="events" className="py-32 px-4 relative overflow-hidden" ref={ref}>
            <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-violet-900/10 to-transparent pointer-events-none" />
            <div className="max-w-4xl mx-auto relative">
                <motion.h2 
                    className="text-center text-3xl font-bold mb-24 tracking-[0.2em] uppercase text-gray-500"
                    initial={{ opacity: 0, letterSpacing: "0em" }}
                    whileInView={{ opacity: 1, letterSpacing: "0.2em" }}
                    transition={{ duration: 1 }}
                >
                    Gradient History
                </motion.h2>
                <div className="relative">
                    <div className="absolute left-1/2 top-0 bottom-0 w-px bg-white/10 transform -translate-x-1/2 h-full">
                        <motion.div 
                            style={{ scaleY, transformOrigin: "top" }}
                            className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-violet-500 via-cyan-500 to-violet-500"
                        />
                    </div>
                    <TimelineItem year="DEC 2024" title="Gradient Hack 1.0" desc="24-hour intense prototyping session focused on Generative AI solutions for campus problems." align="left" index={0} />
                    <TimelineItem year="OCT 2024" title="Intro to Transformers" desc="Deep dive workshop breaking down the architecture of GPT-style models for undergraduates." align="right" index={1} />
                    <TimelineItem year="AUG 2024" title="Club Inception" desc="Gradient was officially chartered to fill the void of high-level ML engineering at BMSCE." align="left" index={2} />
                </div>
            </div>
        </section>
    )
}