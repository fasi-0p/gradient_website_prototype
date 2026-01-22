"use client";
import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, ChevronDown } from 'lucide-react';

const StaggeredText = ({ text, delay = 0 }: { text: string, delay?: number }) => (
    <motion.div 
        className="overflow-hidden flex flex-wrap gap-x-3 justify-center"
        initial="hidden" whileInView="visible" viewport={{ once: true }}
        variants={{ visible: { transition: { staggerChildren: 0.08, delayChildren: delay } }, hidden: {} }}
    >
        {text.split(" ").map((word, i) => (
            <motion.span key={i} className="inline-block" variants={{ hidden: { y: "100%", opacity: 0 }, visible: { y: 0, opacity: 1 } }}>
                {word}
            </motion.span>
        ))}
    </motion.div>
);

export const Hero = () => {
    const { scrollY } = useScroll();
    const y = useTransform(scrollY, [0, 500], [0, 200]);
    const opacity = useTransform(scrollY, [0, 300], [1, 0]);

    return (
        <section className="relative h-screen flex flex-col items-center justify-center text-center px-4 overflow-hidden perspective-1000">
            <motion.div style={{ y, opacity }} className="z-10 max-w-5xl flex flex-col items-center">
                <motion.div 
                    initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.5 }}
                    className="mb-8 inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-violet-500/30 bg-violet-500/10 backdrop-blur-md"
                >
                    <span className="w-1.5 h-1.5 rounded-full bg-violet-400 animate-pulse shadow-[0_0_10px_#8B5CF6]" />
                    <span className="text-[10px] font-mono text-violet-200 uppercase tracking-widest">GRADIENT</span>
                </motion.div>
                
                <div className="text-6xl md:text-8xl lg:text-[10rem] font-bold tracking-tighter leading-[0.85] mb-8 mix-blend-overlay">
                    <StaggeredText text="ENGINEERING" delay={1.6} />
                    <span className="text-transparent bg-clip-text bg-gradient-to-b from-white via-gray-200 to-gray-500">
                        <StaggeredText text="INTELLIGENCE" delay={1.8} />
                    </span>
                </div>
                
                <motion.p 
                    initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.2 }}
                    className="text-lg md:text-xl text-gray-400 max-w-xl mx-auto leading-relaxed mb-12 font-light"
                >
                    We are Gradient. A collective of engineers, researchers, and designers pushing the boundaries of Artificial Intelligence.
                </motion.p>

                <motion.div 
                    initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 2.4 }}
                    className="flex flex-col md:flex-row gap-6 justify-center items-center"
                >
                    <button className="group relative px-8 py-4 bg-white text-black font-bold text-sm tracking-widest uppercase overflow-hidden rounded-sm transition-all hover:scale-105">
                        <span className="relative z-10 flex items-center gap-2">Join the Network <ArrowRight size={16} /></span>
                    </button>
                    <button className="px-8 py-4 border border-white/10 bg-black/20 backdrop-blur-sm text-white font-bold text-sm tracking-widest uppercase rounded-sm hover:bg-white/5 transition-all">
                        View Projects
                    </button>
                </motion.div>
            </motion.div>

            <motion.div 
                className="absolute bottom-10 left-1/2 transform -translate-x-1/2 text-white/30"
                animate={{ y: [0, 5, 0] }} transition={{ duration: 2, repeat: Infinity }}
            >
                <div className="flex flex-col items-center gap-2">
                    <span className="text-[10px] uppercase tracking-widest">Scroll to Explore</span>
                    <ChevronDown size={20} />
                </div>
            </motion.div>
        </section>
    )
}