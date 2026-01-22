"use client";
import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Cpu, Terminal, Zap } from 'lucide-react';

const FeatureCard = ({ icon: Icon, title, desc, index }: any) => (
    <motion.div 
        initial={{ opacity: 0, y: 50, scale: 0.95 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ delay: index * 0.1, duration: 0.5 }}
        className="group p-8 border border-white/5 bg-white/[0.02] backdrop-blur-sm transition-all duration-300 rounded-xl relative overflow-hidden hover:bg-white/[0.05]"
    >
        <div className="mb-6 p-3 bg-gradient-to-br from-violet-500/10 to-cyan-500/10 w-fit rounded-lg border border-white/5">
            <Icon className="text-gray-300 group-hover:text-white transition-colors" size={24} />
        </div>
        <h3 className="text-2xl font-bold mb-3 tracking-tight">{title}</h3>
        <p className="text-gray-400 leading-relaxed text-sm relative z-10">{desc}</p>
        <div className="absolute bottom-0 left-0 w-0 h-1 bg-gradient-to-r from-violet-500 to-cyan-500 transition-all duration-500 group-hover:w-full" />
    </motion.div>
)

export const About = () => {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
    const y = useTransform(scrollYProgress, [0, 1], [50, -50]);

    return (
        <section id="mission" className="py-32 px-4 relative z-10">
            <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-16 mb-24">
                    <div className="flex flex-col justify-center">
                        <h2 className="text-4xl md:text-6xl font-bold tracking-tighter mb-2 leading-tight">NOT JUST A CLUB.</h2>
                        <h2 className="text-4xl md:text-6xl font-bold tracking-tighter text-gray-600 leading-tight">A RESEARCH LAB.</h2>
                    </div>
                    <motion.div ref={ref} style={{ y }} className="flex flex-col justify-center h-full border-l border-white/10 pl-8">
                        <p className="text-xl text-gray-400 leading-relaxed">
                            Gradient bridges the gap between theoretical academia and industrial application. We foster a culture of deep learning, rigorous engineering, and creative problem solving.
                        </p>
                        <div className="mt-8 flex gap-4">
                            <div className="h-1 flex-1 bg-gray-800 rounded-full overflow-hidden">
                                <motion.div initial={{ width: 0 }} whileInView={{ width: "80%" }} transition={{ duration: 1.5 }} className="h-full bg-violet-500" />
                            </div>
                            <div className="h-1 flex-1 bg-gray-800 rounded-full overflow-hidden">
                                <motion.div initial={{ width: 0 }} whileInView={{ width: "60%" }} transition={{ duration: 1.5, delay: 0.2 }} className="h-full bg-cyan-500" />
                            </div>
                        </div>
                    </motion.div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <FeatureCard icon={Cpu} title="Machine Learning" desc="Deep dives into neural architectures, NLP, and Computer Vision." index={0} />
                    <FeatureCard icon={Terminal} title="Engineering" desc="Deployment, MLOps, and scalable architecture. Real systems." index={1} />
                    <FeatureCard icon={Zap} title="Innovation" desc="Hackathons and product development. Turning raw algorithms into solutions." index={2} />
                </div>
            </div>
        </section>
    )
}