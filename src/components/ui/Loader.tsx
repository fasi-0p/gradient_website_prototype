"use client";
import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export const Loader = ({ onComplete }: { onComplete: () => void }) => {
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
        }, 80);
        return () => clearInterval(interval);
    }, [onComplete]);

    return (
        <motion.div 
            className="fixed inset-0 z-[100] bg-[#030305] flex flex-col items-center justify-center font-mono text-white"
            exit={{ opacity: 0, pointerEvents: 'none' }}
            transition={{ duration: 0.8 }}
        >
            <div className="w-64 mb-4">
                <div className="flex justify-between text-xs text-gray-500 mb-2">
                    <span>SYSTEM_INIT</span>
                    <span>GRADIENT_CORE</span>
                </div>
                <div className="h-1 w-full bg-gray-900 rounded-full overflow-hidden">
                    <motion.div 
                        className="h-full bg-white box-shadow-[0_0_20px_white]" 
                        style={{ width: `${Math.min(progress, 100)}%` }} 
                    />
                </div>
            </div>
            <div className="text-4xl font-bold tracking-tighter flex items-end">
                {Math.min(progress, 100)}<span className="text-lg text-gray-500 mb-1 ml-1">%</span>
            </div>
            <div className="mt-4 text-xs text-gray-600 animate-pulse">
                ESTABLISHING NEURAL HANDSHAKE...
            </div>
        </motion.div>
    )
}