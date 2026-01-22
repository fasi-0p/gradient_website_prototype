"use client";
import React, { useState } from 'react';
import { AnimatePresence } from 'framer-motion';

import { Navbar } from '@/components/ui/Navbar';
import { Footer } from '@/components/ui/Footer';
import { Loader } from '@/components/ui/Loader';
import { CustomCursor } from '@/components/ui/CustomCursor';
import { NeuralBackground } from '@/components/canvas/NeuralBackground';

import { Hero } from '@/components/sections/Hero';
import { About } from '@/components/sections/About';
import { StatsSection } from '@/components/sections/Stats';
import { Projects } from '@/components/sections/Projects';
import { EventsTimeline } from '@/components/sections/Timeline';
import { TeamPreview } from '@/components/sections/Team';
import { CinematicScroll } from '@/components/sections/CinematicScroll';

export default function Home() {
  const [loading, setLoading] = useState(true);

  return (
    <div className="min-h-screen text-white overflow-x-hidden">
      <AnimatePresence mode="wait">
        {loading && <Loader onComplete={() => setLoading(false)} />}
      </AnimatePresence>

      {!loading && (
        <div className="relative">
            <CustomCursor />
            <Navbar />
            <NeuralBackground />
            
            <main className="relative z-10">
                <Hero />
                <About />
                <StatsSection />
                <Projects />
                <EventsTimeline />
                <TeamPreview />
                <CinematicScroll />
            </main>
            
            <Footer />
        </div>
      )}
    </div>
  );
}