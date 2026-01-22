"use client";
import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, ChevronDown, Terminal, Cpu, Network, Zap, ExternalLink, Code2 } from 'lucide-react';
import * as THREE from 'three';

// --- 1. ASSETS & CONFIG ---
const THEME = {
  bg: "#030305",
  text: "#F0F0F0",
  accent: "#8B5CF6", // Violet
  secondary: "#06B6D4", // Cyan
};

const GradientLogoSVG = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="paint0_linear" x1="0" y1="0" x2="100" y2="100" gradientUnits="userSpaceOnUse">
        <stop stopColor="#8B5CF6" />
        <stop offset="1" stopColor="#06B6D4" />
      </linearGradient>
      <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur stdDeviation="5" result="coloredBlur"/>
        <feMerge>
          <feMergeNode in="coloredBlur"/>
          <feMergeNode in="SourceGraphic"/>
        </feMerge>
      </filter>
    </defs>
    <g filter="url(#glow)">
      <circle cx="50" cy="50" r="45" stroke="url(#paint0_linear)" strokeWidth="4" opacity="0.8" />
      <path d="M50 25V75" stroke="white" strokeWidth="6" strokeLinecap="round" />
      <path d="M25 50H75" stroke="white" strokeWidth="6" strokeLinecap="round" />
      <circle cx="50" cy="50" r="15" fill="white" />
    </g>
  </svg>
);

// --- 2. THREE.JS BACKGROUND COMPONENT ---
const NeuralBackground = () => {
  const mountRef = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();
  const scrollRotation = useTransform(scrollY, [0, 5000], [0, 2]);

  useEffect(() => {
    if (!mountRef.current) return;

    // Scene Setup
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x030305, 0.002);
    
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.z = 30;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "high-performance" });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    mountRef.current.appendChild(renderer.domElement);

    // Texture Generation
    const createTechTexture = () => {
        const canvas = document.createElement('canvas');
        canvas.width = 64; canvas.height = 64;
        const ctx = canvas.getContext('2d');
        if(!ctx) return new THREE.Texture();
        ctx.beginPath();
        ctx.moveTo(32, 4); ctx.lineTo(60, 56); ctx.lineTo(4, 56); ctx.closePath();
        ctx.fillStyle = '#FFFFFF'; ctx.fill();
        return new THREE.CanvasTexture(canvas);
    };

    // Particles
    const particleCount = 2000; // Adjusted for performance
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const sizes = new Float32Array(particleCount);
    const rotations = new Float32Array(particleCount);
    
    const color1 = new THREE.Color(THEME.accent);
    const color2 = new THREE.Color(THEME.secondary);

    for (let i = 0; i < particleCount; i++) {
      const r = 30 + Math.random() * 20;
      const theta = 2 * Math.PI * Math.random();
      const phi = Math.acos(2 * Math.random() - 1);
      
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi);

      const mixedColor = color1.clone().lerp(color2, Math.random());
      colors[i * 3] = mixedColor.r;
      colors[i * 3 + 1] = mixedColor.g;
      colors[i * 3 + 2] = mixedColor.b;

      sizes[i] = 0.2 + Math.random() * 0.5;
      rotations[i] = Math.random() * 2 * Math.PI;
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    geometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1));

    // Simple Material (Fallback if shaders fail, but usually safe)
    const material = new THREE.PointsMaterial({
        size: 0.2,
        vertexColors: true,
        map: createTechTexture(),
        transparent: true,
        opacity: 0.8,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
    });

    const particles = new THREE.Points(geometry, material);
    scene.add(particles);

    // Animation Loop
    const clock = new THREE.Clock();
    let frameId: number;

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const elapsedTime = clock.getElapsedTime();
      
      // Gentle Rotation
      particles.rotation.y += 0.001;
      particles.rotation.z += 0.0005;

      // Scroll Interaction (Simulated via global window object for simplicity here)
      const currentScroll = window.scrollY;
      const warpActive = currentScroll > 3000;

      if (warpActive) {
          particles.rotation.z += 0.02; // Speed up
          camera.position.z = THREE.MathUtils.lerp(camera.position.z, 10, 0.05); // Zoom in
      } else {
          camera.position.z = THREE.MathUtils.lerp(camera.position.z, 30, 0.05); // Reset
      }

      renderer.render(scene, camera);
    };
    animate();

    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('resize', handleResize);
      if(mountRef.current) mountRef.current.removeChild(renderer.domElement);
      geometry.dispose();
      material.dispose();
    };
  }, []);

  return <div ref={mountRef} className="fixed inset-0 z-0 pointer-events-none" style={{ position: 'fixed', top: 0, left: 0 }} />;
};

// --- 3. UI COMPONENTS ---

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);
    useEffect(() => {
        const handle = () => setScrolled(window.scrollY > 50);
        window.addEventListener('scroll', handle);
        return () => window.removeEventListener('scroll', handle);
    }, []);

    return (
        <motion.nav 
            initial={{ y: -100 }} animate={{ y: 0 }} transition={{ delay: 0.5 }}
            className={`fixed top-0 left-0 right-0 z-50 px-6 py-4 flex justify-between items-center transition-all duration-300 ${scrolled ? 'bg-black/80 backdrop-blur-md border-b border-white/5' : ''}`}
        >
            <div className="flex items-center gap-3 font-bold text-xl tracking-tighter">
                <GradientLogoSVG className="w-8 h-8" />
                <span className="text-white">GRADIENT</span>
            </div>
            <div className="hidden md:flex gap-8 text-sm font-medium tracking-wide text-gray-400">
                {['Mission', 'Events', 'Projects', 'Team'].map((item) => (
                    <span key={item} className="hover:text-white cursor-pointer uppercase text-xs tracking-widest transition-colors">{item}</span>
                ))}
            </div>
            <button className="hidden md:block px-5 py-2 border border-white/20 bg-white/5 backdrop-blur-sm rounded-sm text-xs font-bold uppercase tracking-widest hover:bg-white hover:text-black transition-all">
                Access Terminal
            </button>
        </motion.nav>
    );
};

const Hero = () => {
    const { scrollY } = useScroll();
    const y = useTransform(scrollY, [0, 500], [0, 200]);
    const opacity = useTransform(scrollY, [0, 300], [1, 0]);

    return (
        <section className="relative h-screen flex flex-col items-center justify-center text-center px-4 overflow-hidden">
            <motion.div style={{ y, opacity }} className="z-10 max-w-5xl flex flex-col items-center">
                <div className="mb-8 inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-violet-500/30 bg-violet-500/10 backdrop-blur-md">
                    <span className="w-1.5 h-1.5 rounded-full bg-violet-400 animate-pulse shadow-[0_0_10px_#8B5CF6]" />
                    <span className="text-[10px] font-mono text-violet-200 uppercase tracking-widest">GRADIENT</span>
                </div>
                <h1 className="text-6xl md:text-8xl lg:text-[10rem] font-bold tracking-tighter leading-[0.85] mb-8 text-white">
                    ENGINEERING <br/>
                    <span className="text-transparent bg-clip-text bg-gradient-to-b from-white via-gray-200 to-gray-500">INTELLIGENCE</span>
                </h1>
                <p className="text-lg md:text-xl text-gray-400 max-w-xl mx-auto leading-relaxed mb-12 font-light">
                    We are Gradient. A collective of engineers, researchers, and designers pushing the boundaries of Artificial Intelligence.
                </p>
            </motion.div>
            <motion.div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 text-white/30" animate={{ y: [0, 5, 0] }} transition={{ duration: 2, repeat: Infinity }}>
                <div className="flex flex-col items-center gap-2">
                    <span className="text-[10px] uppercase tracking-widest">Scroll to Explore</span>
                    <ChevronDown size={20} />
                </div>
            </motion.div>
        </section>
    );
};

const About = () => {
    return (
        <section className="py-32 px-4 relative z-10">
            <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-16 mb-24">
                    <div>
                        <h2 className="text-4xl md:text-6xl font-bold tracking-tighter mb-2 leading-tight text-white">NOT JUST A CLUB.</h2>
                        <h2 className="text-4xl md:text-6xl font-bold tracking-tighter text-gray-600 leading-tight">A RESEARCH LAB.</h2>
                    </div>
                    <div className="flex flex-col justify-center border-l border-white/10 pl-8">
                        <p className="text-xl text-gray-400 leading-relaxed">
                            Gradient bridges the gap between theoretical academia and industrial application. We foster a culture of deep learning, rigorous engineering, and creative problem solving.
                        </p>
                    </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {[
                        { icon: Cpu, title: "Machine Learning", desc: "Deep dives into neural architectures." },
                        { icon: Terminal, title: "Engineering", desc: "Deployment, MLOps, and scalable architecture." },
                        { icon: Zap, title: "Innovation", desc: "Hackathons and product development." }
                    ].map((f, i) => (
                        <div key={i} className="p-8 border border-white/5 bg-white/[0.02] backdrop-blur-sm rounded-xl">
                            <f.icon className="text-violet-400 mb-4" size={24} />
                            <h3 className="text-xl font-bold mb-2 text-white">{f.title}</h3>
                            <p className="text-gray-400 text-sm">{f.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

const Projects = () => {
    const projects = [
        { title: "Neural Vision 2.0", desc: "Real-time object detection pipeline.", tags: ["PyTorch", "Jetson"] },
        { title: "Gradient LLM", desc: "Fine-tuned Llama-2 model for campus.", tags: ["LLM", "RAG"] },
        { title: "Campus Sim", desc: "Multi-agent reinforcement learning.", tags: ["RL", "Unity"] }
    ];
    return (
        <section className="py-32 px-4 relative z-10 bg-black/20">
            <div className="max-w-7xl mx-auto">
                <div className="mb-12">
                    <span className="text-xs font-mono text-cyan-400 mb-2 block tracking-widest">BUILD LOG</span>
                    <h2 className="text-4xl md:text-5xl font-bold tracking-tighter text-white">PROJECTS</h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {projects.map((p, i) => (
                        <div key={i} className="group border border-white/5 bg-white/[0.02] p-8 rounded-xl hover:bg-white/[0.05] transition-colors cursor-pointer">
                            <div className="flex justify-between mb-6">
                                <Code2 size={24} className="text-violet-400" />
                                <ExternalLink size={20} className="text-gray-500 group-hover:text-white" />
                            </div>
                            <h3 className="text-2xl font-bold mb-3 text-white">{p.title}</h3>
                            <p className="text-gray-400 text-sm mb-6">{p.desc}</p>
                            <div className="flex gap-2">
                                {p.tags.map(t => <span key={t} className="text-[10px] border border-white/10 px-2 py-1 rounded text-gray-500">{t}</span>)}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

const CinematicScroll = () => {
    const ref = useRef<HTMLElement>(null);
    const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
    
    const opacity1 = useTransform(scrollYProgress, [0, 0.2, 0.3], [0, 1, 0]);
    const opacity2 = useTransform(scrollYProgress, [0.3, 0.5, 0.6], [0, 1, 0]);
    const opacity3 = useTransform(scrollYProgress, [0.6, 0.8, 0.9], [0, 1, 0]);
    const opacity4 = useTransform(scrollYProgress, [0.8, 0.9, 1], [0, 1, 1]);

    return (
        <section ref={ref} className="relative h-[400vh] z-10 pointer-events-none">
            <div className="sticky top-0 h-screen flex flex-col items-center justify-center overflow-hidden">
                <motion.div style={{ opacity: opacity1 }} className="absolute text-center">
                    <h2 className="text-7xl md:text-9xl font-bold tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white to-transparent">ACCELERATE</h2>
                </motion.div>
                <motion.div style={{ opacity: opacity2 }} className="absolute text-center">
                    <h2 className="text-7xl md:text-9xl font-bold tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white to-transparent">THE</h2>
                </motion.div>
                <motion.div style={{ opacity: opacity3 }} className="absolute text-center">
                    <h2 className="text-7xl md:text-9xl font-bold tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-violet-400 to-cyan-400">FUTURE</h2>
                </motion.div>
                <motion.div style={{ opacity: opacity4 }} className="absolute flex flex-col items-center gap-8">
                    <div className="relative w-48 h-48">
                        <div className="absolute inset-0 bg-violet-500 blur-[80px] opacity-40 rounded-full animate-pulse" />
                        <GradientLogoSVG className="w-full h-full drop-shadow-[0_0_50px_rgba(139,92,246,0.6)]" />
                    </div>
                    <h2 className="text-6xl md:text-8xl font-bold tracking-tighter text-white mb-4">GRADIENT</h2>
                    <span className="text-sm font-mono tracking-[0.3em] text-gray-400">PROTOCOL ONLINE</span>
                </motion.div>
            </div>
        </section>
    );
};

const Loader = ({ onComplete }: { onComplete: () => void }) => {
    const [progress, setProgress] = useState(0);
    useEffect(() => {
        const interval = setInterval(() => {
            setProgress(prev => {
                if (prev >= 100) {
                    clearInterval(interval);
                    setTimeout(onComplete, 500);
                    return 100;
                }
                return prev + Math.floor(Math.random() * 10) + 1;
            });
        }, 50);
        return () => clearInterval(interval);
    }, [onComplete]);

    return (
        <motion.div className="fixed inset-0 z-[100] bg-[#030305] flex flex-col items-center justify-center font-mono text-white" exit={{ opacity: 0 }}>
            <div className="text-4xl font-bold tracking-tighter">{Math.min(progress, 100)}%</div>
            <div className="mt-4 text-xs text-gray-600 animate-pulse">ESTABLISHING CONNECTION...</div>
        </motion.div>
    );
};

// --- 4. MAIN PAGE ---
export default function Home() {
  const [loading, setLoading] = useState(true);

  return (
    <div className="min-h-screen font-sans bg-[#030305] text-white selection:bg-violet-500 selection:text-white">
      <AnimatePresence mode="wait">
        {loading && <Loader onComplete={() => setLoading(false)} />}
      </AnimatePresence>

      {!loading && (
        <div className="relative">
            <Navbar />
            <NeuralBackground />
            
            <main className="relative z-10">
                <Hero />
                <About />
                <Projects />
                <CinematicScroll />
            </main>
            
            <footer className="py-12 border-t border-white/10 bg-[#020203] relative z-20 text-center">
                <div className="flex justify-center items-center gap-2 mb-4 opacity-80">
                    <GradientLogoSVG className="w-6 h-6" />
                    <span className="font-bold text-xl tracking-tighter">GRADIENT</span>
                </div>
                <div className="text-gray-500 text-sm font-mono">© 2024 Gradient AI/ML Community BMSCE.</div>
            </footer>
        </div>
      )}
    </div>
  );
}