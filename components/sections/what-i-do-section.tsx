'use client';

import { motion, AnimatePresence, useMotionValue, useTransform } from 'framer-motion';
import { useState, useEffect } from 'react';
import { siteData } from '@/content/site-data';
import { Plus, X } from '@phosphor-icons/react';

interface ServiceLineProps {
  number: string;
  title: string;
  technologies: string[];
  index: number;
  isOpen: boolean;
  onToggle: () => void;
  isTouchDevice: boolean;
  prefersReducedMotion: boolean;
}

function ServiceLine({ number, title, technologies, index, isOpen, onToggle, isTouchDevice, prefersReducedMotion }: ServiceLineProps) {
  // Magnetic hover physics
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  
  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  const cardX = useTransform(mouseX, [0, 400], [-10, 10]);
  const cardY = useTransform(mouseY, [0, 400], [-10, 10]);

  // Premium easing curves (array format for Framer Motion)
  const easeOut = [0.23, 1, 0.32, 1] as const;
  const easeInOut = [0.77, 0, 0.175, 1] as const;

  const content = (
    <>
      {/* Double-Bezel Card Architecture */}
      <motion.div
        className="relative bg-black/40 backdrop-blur-xl border border-white/10 p-6 sm:p-8 rounded-[2rem]"
        style={{ 
          transform: !isTouchDevice ? `translate(${cardX}px, ${cardY}px)` : undefined,
        }}
        transition={{ type: 'spring', stiffness: 150, damping: 20 }}
        onMouseMove={!isTouchDevice ? handleMouseMove : undefined}
      >
        {/* Inner highlight */}
        <div className="absolute inset-0 rounded-[2rem] shadow-[inset_0_1px_1px_rgba(255,255,255,0.15)] pointer-events-none" />
        
        <div className="relative z-10">
          <div className="flex items-center gap-6 sm:gap-10 mb-8 sm:mb-12">
            <motion.span
              className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black text-zinc-700 transition-colors"
              animate={{ color: (isTouchDevice && isOpen) ? '#FF3B30' : undefined }}
              transition={{ duration: 0.4, ease: easeOut as any }}
            >
              {number}
            </motion.span>
            <motion.div
              className="flex-1 h-px bg-zinc-800 transition-colors"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 + 0.1, duration: 0.8, ease: easeOut as any }}
              animate={{ backgroundColor: (isTouchDevice && isOpen) ? '#FF3B30' : undefined }}
            />
          </div>

          <div className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-black mb-6 sm:mb-8 relative">
            <span
              className={`transition-colors ${isTouchDevice && isOpen ? 'text-[#FF3B30]' : 'text-zinc-400'}`}
            >
              {title}
            </span>
            {isTouchDevice && (
              <motion.button
                onClick={onToggle}
                className="absolute right-0 top-1/2 -translate-y-1/2 p-3 text-zinc-500 hover:text-[#FF3B30] transition-colors bg-black/30 rounded-full"
                aria-expanded={isOpen}
                aria-controls={`tech-list-${index}`}
                style={{ minHeight: '48px', minWidth: '48px' }}
              >
                <motion.div
                  animate={{ rotate: isOpen ? 90 : 0 }}
                  transition={{ duration: prefersReducedMotion ? 0 : 0.3, ease: easeOut as any }}
                >
                  {isOpen ? <X size={24} weight="light" /> : <Plus size={24} weight="light" />}
                </motion.div>
              </motion.button>
            )}
          </div>

          <AnimatePresence>
            {(isTouchDevice ? isOpen : true) && (
              <motion.div
                id={`tech-list-${index}`}
                className="flex flex-wrap gap-2 sm:gap-3"
                initial={isTouchDevice ? { height: 0, opacity: 0 } : { opacity: 0 }}
                animate={isTouchDevice ? { height: 'auto', opacity: 1 } : { opacity: 1 }}
                exit={isTouchDevice ? { height: 0, opacity: 0 } : { opacity: 0 }}
                transition={prefersReducedMotion ? { duration: 0 } : { duration: 0.4, ease: easeInOut as any }}
              >
                {technologies.map((tech, techIndex) => (
                  <motion.span
                    key={tech}
                    className="text-sm sm:text-base px-4 py-2 bg-zinc-900 rounded-2xl border border-zinc-800 text-zinc-400 transition-colors"
                    initial={isTouchDevice ? { opacity: 0, y: 12 } : { opacity: 0 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={prefersReducedMotion ? { duration: 0 } : { delay: techIndex * 0.04, duration: 0.3, ease: easeOut as any }}
                  >
                    {tech}
                  </motion.span>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </>
  );

  if (isTouchDevice) {
    return (
      <motion.div
        className="min-h-[48px]"
        initial={{ opacity: 0, x: -40 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: index * 0.1, ease: easeOut as any }}
      >
        {content}
      </motion.div>
    );
  }

  return (
    <motion.div
      className="cursor-pointer"
      initial={{ opacity: 0, x: -40 }}
      whileInView={{ opacity: 1, x: 0 }}
      whileHover={{ x: 16 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay: index * 0.1, ease: easeOut as any }}
    >
      {content}
    </motion.div>
  );
}

export function WhatIDoSection() {
  const [isTouchDevice, setIsTouchDevice] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [openIndex, setOpenIndex] = useState(0);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(hover: none), (pointer: coarse)');
    setIsTouchDevice(mediaQuery.matches);

    const handleChange = (e: MediaQueryListEvent) => {
      setIsTouchDevice(e.matches);
    };

    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  useEffect(() => {
    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(reducedMotionQuery.matches);

    const handleChange = (e: MediaQueryListEvent) => {
      setPrefersReducedMotion(e.matches);
    };

    reducedMotionQuery.addEventListener('change', handleChange);
    return () => reducedMotionQuery.removeEventListener('change', handleChange);
  }, []);

  const services = [
    {
      number: '01',
      title: 'Applications web',
      technologies: ['React', 'Next.js', 'Laravel', 'NestJS', 'Tailwind CSS', 'Bootstrap', 'HTML', 'CSS', 'JavaScript']
    },
    {
      number: '02',
      title: 'Applications desktop',
      technologies: ['Python']
    },
    {
      number: '03',
      title: 'Bases de données',
      technologies: siteData.skills.databases
    },
    {
      number: '04',
      title: 'Outils',
      technologies: siteData.skills.tools
    }
  ];

  const handleToggle = (index: number) => {
    setOpenIndex(openIndex === index ? -1 : index);
  };

  return (
    <section id="faire" className="min-h-[100dvh] flex items-center justify-center px-4 py-24">
      <div className="max-w-7xl mx-auto w-full">
        <div className="space-y-8 sm:space-y-12">
          {services.map((service, index) => (
            <ServiceLine
              key={service.number}
              number={service.number}
              title={service.title}
              technologies={service.technologies}
              index={index}
              isOpen={openIndex === index}
              onToggle={() => handleToggle(index)}
              isTouchDevice={isTouchDevice}
              prefersReducedMotion={prefersReducedMotion}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
