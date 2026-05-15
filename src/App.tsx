/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, useScroll, useTransform, AnimatePresence } from 'motion/react';
import { Rocket, Stars, Moon, Orbit, Globe, Milestone, MousePointer2, ChevronDown } from 'lucide-react';
import React, { useEffect, useState, useRef } from 'react';

const STARS_COUNT = 200;

function StarField() {
  const [stars, setStars] = useState<{ id: number; x: number; y: number; size: number; duration: number }[]>([]);

  useEffect(() => {
    const newStars = Array.from({ length: STARS_COUNT }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 2 + 1,
      duration: Math.random() * 3 + 2,
    }));
    setStars(newStars);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {stars.map((star) => (
        <div
          key={star.id}
          className="star animate-twinkle"
          style={{
            left: `${star.x}%`,
            top: `${star.y}%`,
            width: `${star.size}px`,
            height: `${star.size}px`,
            '--twinkle-duration': `${star.duration}s`,
          } as React.CSSProperties}
        />
      ))}
    </div>
  );
}

function Astronaut() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <motion.div
      className="fixed pointer-events-none z-50 flex flex-col items-center"
      animate={{
        x: mousePos.x - 50,
        y: mousePos.y - 50,
      }}
      transition={{ type: 'spring', damping: 20, stiffness: 50 }}
    >
      <motion.div
        animate={{ rotate: [0, 5, -5, 0], y: [0, -10, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="relative w-24 h-24 flex items-center justify-center">
            {/* Minimalist Astronaut representation */}
            <div className="w-12 h-16 bg-white/90 rounded-2xl relative shadow-[0_0_30px_rgba(255,255,255,0.3)]">
                <div className="absolute top-2 left-2 right-2 h-6 bg-slate-900 rounded-lg overflow-hidden border border-white/20">
                     <div className="absolute inset-0 bg-gradient-to-tr from-purple-500/20 to-transparent" />
                </div>
                <div className="absolute bottom-4 left-[-10px] w-6 h-10 bg-white/80 rounded-full rotate-[-15deg] origin-top" />
                <div className="absolute bottom-4 right-[-10px] w-6 h-10 bg-white/80 rounded-full rotate-[15deg] origin-top" />
                <div className="absolute bottom-[-10px] left-1 w-5 h-8 bg-white/80 rounded-lg" />
                <div className="absolute bottom-[-10px] right-1 w-5 h-8 bg-white/80 rounded-lg" />
            </div>
            {/* Jetpack bubbles */}
            <motion.div 
                className="absolute -bottom-4 w-4 h-4 bg-blue-400/40 rounded-full blur-md"
                animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0.2, 0.5] }}
                transition={{ duration: 0.5, repeat: Infinity }}
            />
        </div>
      </motion.div>
      <div className="mt-2 text-[10px] font-mono uppercase tracking-[0.3em] text-white/40">EXPLORER_UNIT_01</div>
    </motion.div>
  );
}

function Section({ children, title, description, icon: Icon }: { children: React.ReactNode; title: string; description: string; icon: any }) {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start end", "end start"]
    });

    const y = useTransform(scrollYProgress, [0, 1], [100, -100]);
    const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

    return (
        <motion.section 
            ref={ref}
            className="min-h-screen flex flex-col items-center justify-center relative py-20 px-4"
            style={{ opacity }}
        >
            <motion.div style={{ y }} className="text-center max-w-4xl z-10">
                <div className="flex justify-center mb-6">
                    <div className="p-4 rounded-full bg-white/5 border border-white/10 shadow-2xl">
                        <Icon className="w-12 h-12 text-blue-400" />
                    </div>
                </div>
                <h2 className="text-6xl md:text-8xl font-black mb-6 tracking-tighter uppercase italic">{title}</h2>
                <p className="text-xl md:text-2xl text-gray-400 font-light leading-relaxed max-w-2xl mx-auto">{description}</p>
                <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
                    {children}
                </div>
            </motion.div>
        </motion.section>
    );
}

function DustParticles() {
  const [particles, setParticles] = useState<{ id: number; x: number; y: number; size: number; duration: number }[]>([]);

  useEffect(() => {
    const newParticles = Array.from({ length: 50 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 4 + 2,
      duration: Math.random() * 10 + 10,
    }));
    setParticles(newParticles);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full bg-white/5 blur-sm"
          animate={{
            x: [0, Math.random() * 100 - 50],
            y: [0, Math.random() * 100 - 50],
            opacity: [0.1, 0.4, 0.1],
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            ease: "linear",
          }}
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: `${p.size}px`,
            height: `${p.size}px`,
          }}
        />
      ))}
    </div>
  );
}

function Spaceship() {
  return (
    <motion.div
      className="fixed z-20 pointer-events-none"
      initial={{ x: "-20vw", y: "20vh", rotate: 15 }}
      animate={{
        x: "120vw",
        y: "40vh",
      }}
      transition={{
        duration: 25,
        repeat: Infinity,
        ease: "linear",
      }}
    >
      <div className="relative group">
        <div className="w-16 h-4 bg-slate-400 rounded-full relative shadow-[0_0_20px_rgba(59,130,246,0.5)]">
            <div className="absolute top-[-4px] left-4 w-6 h-4 bg-slate-300 rounded-t-full" />
            <div className="absolute right-[-2px] top-1/2 -translate-y-1/2 w-4 h-2 bg-blue-400 rounded-sm blur-[2px] animate-pulse" />
        </div>
        <div className="absolute -bottom-1 w-full flex justify-between px-2">
            <div className="w-2 h-1 bg-red-500/50 rounded-full animate-ping" />
            <div className="w-2 h-1 bg-red-500/50 rounded-full animate-ping delay-75" />
        </div>
      </div>
    </motion.div>
  );
}

export default function App() {
  const { scrollYProgress } = useScroll();
  const scale = useTransform(scrollYProgress, [0, 0.1], [1, 1.5]);
  const blur = useTransform(scrollYProgress, [0, 0.1], [0, 10]);

  return (
    <div className="relative min-h-screen bg-cosmic-bg text-white selection:bg-purple-500 selection:text-white">
      <StarField />
      <DustParticles />
      <Spaceship />
      <div className="cosmic-gradient" />
      <Astronaut />

      {/* Hero Section */}
      <section className="h-screen w-full flex flex-col items-center justify-center relative overflow-hidden px-4">
        <motion.div 
            className="absolute inset-0 z-0 pointer-events-none flex items-center justify-center overflow-hidden"
            style={{ scale, filter: `blur(${blur}px)` }}
        >
            {/* Giant Planet Placeholder */}
            <div className="w-[60vw] h-[60vw] rounded-full bg-gradient-to-br from-purple-900 to-black relative shadow-[0_0_200px_rgba(76,29,149,0.3)] border border-white/5">
                <div className="absolute inset-0 opacity-40 mix-blend-overlay bg-[url('https://picsum.photos/seed/planet/2000/2000')] bg-cover mask-edge" />
                <div className="absolute top-[20%] left-[-20%] w-full h-[4px] bg-white/20 blur-sm rotate-12 shadow-[0_0_20px_white]" />
            </div>
            {/* Secondary celestial body */}
            <motion.div 
                animate={{ x: [0, 100, 0], y: [0, -50, 0], rotate: 360 }}
                transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
                className="absolute top-1/4 right-1/4 w-32 h-32 rounded-full bg-blue-500/20 blur-2xl" 
            />
        </motion.div>

        <div className="relative z-10 text-center flex flex-col items-center">
            <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.2 }}
            >
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-md mb-8">
                    <Stars className="w-4 h-4 text-purple-400" />
                    <span className="text-xs font-mono tracking-widest uppercase">System Initialization Complete</span>
                </div>
                <h1 className="text-[12vw] font-black leading-none uppercase tracking-tighter italic mb-4">
                    COSMIC<br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 drop-shadow-2xl">ODYSSEY</span>
                </h1>
                <p className="text-gray-400 text-lg md:text-xl font-light tracking-wide max-w-xl mx-auto uppercase">
                    Venture into the heart of the multiverse. Discover celestial wonders beyond human comprehension.
                </p>
                <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.5 }}
                    className="mt-12 flex flex-col items-center gap-4"
                >
                    <div className="w-[1px] h-20 bg-gradient-to-b from-transparent via-white/50 to-transparent" />
                    <span className="text-[10px] font-mono tracking-[0.5em] text-white/40 animate-pulse uppercase">Scroll to initiate departure</span>
                </motion.div>
            </motion.div>
        </div>

        {/* HUD Elements */}
        <div className="absolute top-8 left-8 hidden lg:block">
            <div className="space-y-4 font-mono text-[10px] text-white/30 uppercase tracking-widest">
                <div>COORD: LX-45.2 // SY-98.0</div>
                <div>VESSEL: VOYAGER_X</div>
                <div>OXYGEN: 98%</div>
                <div className="h-[2px] w-32 bg-white/10 overflow-hidden">
                    <motion.div className="h-full bg-blue-500/50" animate={{ x: [-128, 128] }} transition={{ duration: 3, repeat: Infinity }} />
                </div>
            </div>
        </div>
        <div className="absolute bottom-8 right-8 hidden lg:block">
             <div className="flex items-center gap-4 font-mono text-[10px] text-white/30 uppercase tracking-widest">
                <div className="flex flex-col items-end">
                    <span>SIGNAL STRENGTH</span>
                    <div className="flex gap-1 mt-1">
                        <div className="w-1 h-3 bg-blue-500/50" />
                        <div className="w-1 h-3 bg-blue-500/50" />
                        <div className="w-1 h-3 bg-blue-500/50" />
                        <div className="w-1 h-3 bg-white/10" />
                    </div>
                </div>
            </div>
        </div>
      </section>

      {/* Nebula Section */}
      <Section 
        title="Nebula Clouds" 
        description="Vast interstellar clouds of dust, hydrogen, helium and other ionized gases."
        icon={Orbit}
      >
        <div className="glass-card p-8 group hover:bg-white/10 transition-colors">
            <Globe className="w-8 h-8 text-purple-400 mb-4" />
            <h3 className="text-2xl font-bold mb-2">Orion Cluster</h3>
            <p className="text-gray-400 text-sm">Where stars are born within stellar nurseries of glowing gas.</p>
        </div>
        <div className="glass-card p-8 group hover:bg-white/10 transition-colors">
            <Moon className="w-8 h-8 text-blue-400 mb-4" />
            <h3 className="text-2xl font-bold mb-2">Dark Pillars</h3>
            <p className="text-gray-400 text-sm">Cold molecular clouds blocking the distant light of galaxies.</p>
        </div>
      </Section>

      {/* Black Hole Section */}
      <Section 
        title="Event Horizon" 
        description="A region of spacetime where gravity is so strong that nothing can escape."
        icon={Orbit}
      >
        <div className="glass-card p-8 flex items-start gap-6 col-span-1 md:col-span-2">
            <div className="w-24 h-24 rounded-full bg-black border-4 border-white/20 shadow-[0_0_100px_white] flex-shrink-0 animate-pulse" />
            <div>
                <h3 className="text-3xl font-black mb-4 uppercase italic">Singularity Point</h3>
                <p className="text-gray-400 mb-4">Current sensors indicate massive time dilation. Approaching with caution.</p>
                <div className="flex gap-4">
                    <button className="px-6 py-2 bg-white text-black text-xs font-bold uppercase tracking-widest hover:bg-gray-200 transition-colors">Abort Mission</button>
                    <button className="px-6 py-2 border border-white/20 text-white text-xs font-bold uppercase tracking-widest hover:bg-white/5 transition-colors">Engage Drive</button>
                </div>
            </div>
        </div>
      </Section>

      {/* Footer / Final Exploration */}
      <section className="h-[50vh] flex flex-col items-center justify-center relative overflow-hidden border-t border-white/5">
        <div className="absolute inset-0 bg-gradient-to-t from-blue-900/10 to-transparent" />
        <motion.div
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 10, repeat: Infinity }}
            className="text-center transition-all"
        >
             <h2 className="text-4xl font-bold tracking-[0.5em] uppercase mb-4 text-white/60">Beyond the stars</h2>
             <div className="flex justify-center gap-8 mt-12 opacity-30">
                <Milestone className="w-6 h-6" />
                <Orbit className="w-6 h-6" />
                <Globe className="w-6 h-6" />
             </div>
        </motion.div>
      </section>

      {/* Progress Bar */}
      <motion.div 
        className="fixed bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 z-[100] origin-left"
        style={{ scaleX: scrollYProgress }}
      />
    </div>
  );
}
