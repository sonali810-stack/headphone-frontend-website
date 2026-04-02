'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import Navbar from '@/components/Navbar';
import ImageSequenceCanvas from '@/components/ImageSequenceCanvas';
import { useRef } from 'react';

// Reusable Section Component
function ScrollSection({
  start,
  end,
  fadeInStart,
  fadeInEnd,
  fadeOutStart,
  fadeOutEnd,
  children,
  className
}: {
  start: number,
  end: number,
  fadeInStart?: number,
  fadeInEnd?: number,
  fadeOutStart?: number,
  fadeOutEnd?: number,
  children: React.ReactNode,
  className?: string
}) {
  const { scrollYProgress } = useScroll();

  // Default fade zones if not provided (10% buffers)
  const fInS = fadeInStart ?? start;
  const fInE = fadeInEnd ?? (start + (end - start) * 0.2);
  const fOutS = fadeOutStart ?? (end - (end - start) * 0.2);
  const fOutE = fadeOutEnd ?? end;

  const opacity = useTransform(
    scrollYProgress,
    [Math.max(0, fInS - 0.05), fInS, fInE, fOutS, fOutE, Math.min(1, fOutE + 0.05)],
    [0, 0, 1, 1, 0, 0]
  );

  const y = useTransform(
    scrollYProgress,
    [fInS, fInE, fOutS, fOutE],
    [50, 0, 0, -50]
  );

  // Add blur effect
  const filter = useTransform(
    scrollYProgress,
    [fInS, fInE, fOutS, fOutE],
    ["blur(10px)", "blur(0px)", "blur(0px)", "blur(10px)"]
  );

  return (
    <motion.div
      style={{ opacity, y, filter }}
      className={`fixed inset-0 flex items-center p-8 pointer-events-none z-10 ${className}`}
    >
      {children}
    </motion.div>
  );
}

export default function Home() {
  const containerRef = useRef(null);

  return (
    <main ref={containerRef} className="relative w-full h-[600vh] bg-[#050505]">
      <Navbar />

      {/* Background Canvas */}
      <ImageSequenceCanvas />

      {/* Scroll Overlay Gradient (Optional: Adds depth at top/bottom) */}
      <div className="fixed inset-0 pointer-events-none z-1 bg-gradient-to-b from-transparent via-transparent to-black/20" />

      {/* Hero Section (0% - 15%) */}
      <ScrollSection start={0} end={0.15} fadeInStart={0} fadeInEnd={0.02} fadeOutStart={0.12} fadeOutEnd={0.15} className="justify-center text-center">
        <div className="space-y-6 max-w-4xl mx-auto">
          <h1 className="text-6xl md:text-8xl font-bold tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white to-white/70 drop-shadow-2xl">
            Sony WH-1000XM6
          </h1>
          <p className="text-xl md:text-2xl text-white/70 font-light tracking-wide">
            Silence, perfected.
          </p>
          <p className="text-sm md:text-base text-white/40 uppercase tracking-[0.2em]">
            Flagship Wireless Noise Cancelling
          </p>
        </div>
      </ScrollSection>

      {/* Engineering Reveal (15% - 40%) */}
      <ScrollSection start={0.15} end={0.4} fadeInStart={0.18} fadeInEnd={0.25} fadeOutStart={0.35} fadeOutEnd={0.4} className="justify-start pl-12 md:pl-24">
        <div className="max-w-xl space-y-6">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white leading-tight">
            Precision-engineered <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-sony-blue to-sony-cyan">
              for silence.
            </span>
          </h2>
          <div className="h-0.5 w-24 bg-gradient-to-r from-sony-blue to-transparent opacity-50" />
          <p className="text-lg text-white/60 leading-relaxed font-light">
            Custom drivers, sealed acoustic chambers, and optimized airflow deliver studio-grade clarity.
            Every component is tuned for balance, power, and comfort—hour after hour.
          </p>
        </div>
      </ScrollSection>

      {/* Noise Cancelling (40% - 65%) */}
      <ScrollSection start={0.4} end={0.65} fadeInStart={0.45} fadeInEnd={0.5} fadeOutStart={0.6} fadeOutEnd={0.65} className="justify-end pr-12 md:pr-24 text-right">
        <div className="max-w-xl space-y-6 ml-auto">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white leading-tight">
            Adaptive noise cancelling, <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-l from-sony-cyan to-white">
              redefined.
            </span>
          </h2>
          <div className="h-0.5 w-24 bg-gradient-to-l from-sony-cyan to-transparent opacity-50 ml-auto" />
          <ul className="space-y-3 text-lg text-white/60 font-light">
            <li className="flex items-center justify-end gap-3">
              Multi-microphone array listens in every direction
              <span className="w-1.5 h-1.5 rounded-full bg-sony-cyan shadow-[0_0_10px_#00D6FF]" />
            </li>
            <li className="flex items-center justify-end gap-3">
              Real-time noise analysis adjusts to your environment
              <span className="w-1.5 h-1.5 rounded-full bg-sony-cyan/60" />
            </li>
            <li className="flex items-center justify-end gap-3">
              Your music stays pure—planes, trains, and crowds fade away
              <span className="w-1.5 h-1.5 rounded-full bg-sony-cyan/30" />
            </li>
          </ul>
        </div>
      </ScrollSection>

      {/* Sound & Upscaling (65% - 85%) */}
      <ScrollSection start={0.65} end={0.85} fadeInStart={0.7} fadeInEnd={0.75} fadeOutStart={0.82} fadeOutEnd={0.85} className="justify-start pl-12 md:pl-24">
        <div className="max-w-xl space-y-6">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white leading-tight">
            Immersive, <br />
            <span className="text-white/80">lifelike sound.</span>
          </h2>
          <p className="text-lg text-white/60 leading-relaxed font-light">
            High-performance drivers unlock detail, depth, and texture in every track.
            <br /><br />
            <span className="text-white">AI-enhanced upscaling</span> restores clarity to compressed audio, so every note feels alive.
          </p>
        </div>
      </ScrollSection>

      {/* Reassembly & CTA (85% - 100%) */}
      <ScrollSection start={0.85} end={1.0} fadeInStart={0.88} fadeInEnd={0.92} fadeOutStart={0.99} fadeOutEnd={1.0} className="justify-center text-center">
        <div className="space-y-8 max-w-2xl mx-auto pointer-events-auto">
          <h2 className="text-5xl md:text-7xl font-bold tracking-tighter text-white">
            Hear everything. <br />
            <span className="text-white/50">Feel nothing else.</span>
          </h2>
          <p className="text-xl text-white/60">
            WH-1000XM6. Designed for focus, crafted for comfort.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <button className="group relative px-8 py-4 rounded-full bg-white text-black font-semibold tracking-wide overflow-hidden transition-transform hover:scale-105 active:scale-95">
              <span className="relative z-10 group-hover:text-black">Experience WH-1000XM6</span>
              <div className="absolute inset-0 bg-gradient-to-r from-gray-100 to-white opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="absolute inset-0 bg-white" />
            </button>
            <button className="px-8 py-4 rounded-full border border-white/20 text-white font-medium hover:bg-white/10 transition-colors">
              See full specs
            </button>
          </div>
        </div>
      </ScrollSection>

      {/* Progress Indicator */}
      <motion.div
        style={{ scaleX: useTransform(useScroll().scrollYProgress, [0, 1], [0, 1]) }}
        className="fixed bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-sony-blue to-sony-cyan origin-left z-50"
      />
    </main>
  );
}
