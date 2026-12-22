'use client';

import { motion } from 'framer-motion';
import { useState, useEffect, useRef } from 'react';
import { siteConfig } from '@/lib/site.config';

export function Hero() {
  const brand = siteConfig.brand;
  const name = siteConfig.name;
  const title = siteConfig.title;
  const location = siteConfig.location;

  const brandLetters = brand.split('');
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [lightPosition, setLightPosition] = useState({ x: 0, y: 0 });
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const requestRef = useRef<number | null>(null);

  // Premium easing curves (array format for Framer Motion)
  const easeOut = [0.23, 1, 0.32, 1] as const;
  const easeInOut = [0.77, 0, 0.175, 1] as const;

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);

    const handleChange = (e: MediaQueryListEvent) => {
      setPrefersReducedMotion(e.matches);
    };

    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePosition({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  useEffect(() => {
    if (prefersReducedMotion) return;

    const animate = () => {
      setLightPosition((prev) => ({
        x: prev.x + (mousePosition.x - prev.x) * 0.08,
        y: prev.y + (mousePosition.y - prev.y) * 0.08,
      }));
      requestRef.current = requestAnimationFrame(animate);
    };

    requestRef.current = requestAnimationFrame(animate);

    return () => {
      if (requestRef.current !== null) {
        cancelAnimationFrame(requestRef.current);
      }
    };
  }, [mousePosition, prefersReducedMotion]);

  return (
    <section
      className="min-h-[100dvh] flex items-center justify-center px-4 relative overflow-hidden bg-zinc-950"
      onMouseMove={handleMouseMove}
    >
      {/* Layered Ambient Gradient Orbs - Premium Depth */}
      {!prefersReducedMotion && (
        <>
          <motion.div
            className="fixed pointer-events-none"
            style={{
              left: lightPosition.x,
              top: lightPosition.y,
              transform: 'translate(-50%, -50%)',
            }}
            animate={{
              opacity: [0.5, 0.7, 0.5],
              scale: [1, 1.1, 1],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              repeatType: 'reverse',
              ease: easeInOut as any,
            }}
          >
            <div
              className="w-[700px] h-[700px] rounded-full"
              style={{
                background: 'radial-gradient(circle, rgba(255, 59, 48, 0.15) 0%, transparent 60%)',
              }}
            />
          </motion.div>
          
          {/* Secondary accent orb - different phase */}
          <motion.div
            className="fixed pointer-events-none"
            style={{
              left: '30%',
              top: '40%',
            }}
            animate={{
              x: [0, 100, 0],
              y: [0, -50, 0],
              opacity: [0.3, 0.5, 0.3],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: easeInOut as any,
            }}
          >
            <div
              className="w-[400px] h-[400px] rounded-full"
              style={{
                background: 'radial-gradient(circle, rgba(255, 59, 48, 0.08) 0%, transparent 50%)',
              }}
            />
          </motion.div>
        </>
      )}

      <div className="max-w-7xl mx-auto w-full relative z-10 px-2">
        {/* Cinematic Text Reveal - Staggered letter entry with mask effect */}
        <motion.h1
          className="text-6xl sm:text-7xl md:text-9xl lg:text-[10rem] xl:text-[14rem] font-black tracking-tighter mb-12 text-zinc-100 break-words leading-[0.85] uppercase"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.3, ease: easeOut as any }}
        >
          {brandLetters.map((letter, index) => (
            <motion.span
              key={index}
              initial={{ opacity: 0, y: 80, rotateX: 45 }}
              animate={{ opacity: 1, y: 0, rotateX: 0 }}
              transition={{
                duration: 1,
                delay: 0.4 + index * 0.04,
                ease: easeOut as any,
              }}
              className="inline-block"
            >
              {letter === '<' || letter === '>' ? (
                <motion.span
                  animate={{ 
                    opacity: [1, 0.6, 1],
                    filter: ['brightness(1)', 'brightness(1.3)', 'brightness(1)']
                  }}
                  transition={{ 
                    duration: 2, 
                    repeat: Infinity, 
                    repeatDelay: 1,
                    ease: easeInOut as any 
                  }}
                  className="text-[#FF3B30] inline-block"
                >
                  {letter}
                </motion.span>
              ) : (
                letter
              )}
            </motion.span>
          ))}
        </motion.h1>

        {/* Subtitle with parallax feel */}
        <motion.div
          className="space-y-4"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.2, ease: easeOut as any }}
        >
          <motion.p
            className="text-xl md:text-2xl lg:text-3xl xl:text-4xl text-zinc-300 break-words leading-relaxed"
          whileHover={{ x: 10 }}
            transition={{ duration: 0.4, ease: easeOut as any }}
          >
            {name} — <span className="text-zinc-500">{title}</span>
          </motion.p>

          <motion.p
            className="text-sm md:text-base text-zinc-600 font-mono tracking-wide"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.5, ease: easeOut as any }}
          >
            {location}
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}
