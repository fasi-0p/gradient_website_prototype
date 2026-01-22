"use client";
import React from 'react';
import { motion } from 'framer-motion';
import { Code2, ExternalLink } from 'lucide-react';

const ProjectCard = ({ project, index }: any) => (
    <motion.div 
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: index * 0.1 }}
        className="group relative border border-white/5 bg-white/[0.02] p-8 rounded-xl hover:bg-white/[0.05] transition-colors cursor-pointer"
    >
        <div className="flex justify-between items-start mb-6">
            <div className="p-3 rounded-lg bg-violet-500/10 border border-violet-500/20 group-hover:border-violet-500/50 transition-colors">
                <Code2 size={24} className="text-violet-400" />
            </div>
            <ExternalLink size={20} className="text-gray-500 group-hover:text-white transition-colors" />
        </div>
        <h3 className="text-2xl font-bold mb-3">{project.title}</h3>
        <p className="text-gray-400 text-sm mb-6">{project.desc}</p>
        <div className="flex flex-wrap gap-2">
            {project.tags.map((tag: string) => (
                <span key={tag} className="text-[10px] uppercase tracking-wider border border-white/10 px-2 py-1 rounded text-gray-500 group-hover:text-gray-300 transition-colors">
                    {tag}
                </span>
            ))}
        </div>
    </motion.div>
)

export const Projects = () => {
    const projects = [
        { title: "Neural Vision 2.0", desc: "Real-time object detection pipeline optimized for edge devices.", tags: ["PyTorch", "Jetson"] },
        { title: "Gradient LLM", desc: "Fine-tuned Llama-2 model specifically for BMSCE academic queries.", tags: ["LLM", "RAG"] },
        { title: "Campus Sim", desc: "Multi-agent reinforcement learning environment mimicking traffic.", tags: ["RL", "Unity"] }
    ];

    return (
        <section id="projects" className="py-32 px-4 relative z-10 bg-black/20">
            <div className="max-w-7xl mx-auto">
                <div className="mb-12">
                    <span className="text-xs font-mono text-cyan-400 mb-2 block tracking-widest">BUILD LOG</span>
                    <h2 className="text-4xl md:text-5xl font-bold tracking-tighter">PROJECTS</h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {projects.map((p, i) => (
                        <ProjectCard key={i} project={p} index={i} />
                    ))}
                </div>
            </div>
        </section>
    );
};