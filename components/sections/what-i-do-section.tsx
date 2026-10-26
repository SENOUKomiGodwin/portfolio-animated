'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import { siteData } from '@/content/site-data';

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
  const PlusIcon = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="12" y1="5" x2="12" y2="19" />
      <line x1="5" y1="12" x2="19" y2="12" />
    </svg>
  );

  const CloseIcon = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  );

  const content = (
    <>
      <div className="flex items-center gap-4 sm:gap-8 mb-8 sm:mb-12">
        <motion.span
          className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-zinc-800 group-hover:text-[#00ff41] transition-colors"
          animate={{ color: (isTouchDevice && isOpen) ? '#00ff41' : undefined }}
        >
          {number}
        </motion.span>
        <motion.div
          className="flex-1 h-px bg-zinc-800 group-hover:bg-[#00ff41] transition-colors"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ delay: index * 0.2 + 0.1, duration: 0.8 }}
          animate={{ backgroundColor: (isTouchDevice && isOpen) ? '#00ff41' : undefined }}
        />
      </div>

      <div className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold mb-4 sm:mb-6 pl-20 sm:pl-32 relative">
        <span
          className={`transition-colors ${isTouchDevice && isOpen ? 'text-[#00ff41]' : 'text-zinc-400 group-hover:text-[#00ff41]'}`}
        >
          {title}
        </span>
        {isTouchDevice && (
          <motion.button
            onClick={onToggle}
            className="absolute right-0 top-1/2 -translate-y-1/2 p-2 text-zinc-400 hover:text-[#00ff41] transition-colors"
            aria-expanded={isOpen}
            aria-controls={`tech-list-${index}`}
            style={{ minHeight: '48px', minWidth: '48px' }}
          >
            <motion.div
              animate={{ rotate: isOpen ? 90 : 0 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.3 }}
            >
              {isOpen ? <CloseIcon /> : <PlusIcon />}
            </motion.div>
          </motion.button>
        )}
      </div>

      <AnimatePresence>
        {(isTouchDevice ? isOpen : true) && (
          <motion.div
            id={`tech-list-${index}`}
            className="pl-20 sm:pl-32 flex flex-wrap gap-2 sm:gap-3"
            initial={isTouchDevice ? { height: 0, opacity: 0 } : { opacity: 0 }}
            animate={isTouchDevice ? { height: 'auto', opacity: 1 } : { opacity: 1 }}
            exit={isTouchDevice ? { height: 0, opacity: 0 } : { opacity: 0 }}
            transition={prefersReducedMotion ? { duration: 0 } : { duration: 0.3, ease: 'easeInOut' }}
          >
            {technologies.map((tech, techIndex) => (
              <motion.span
                key={tech}
                className="text-sm sm:text-base px-3 py-1 sm:px-4 sm:py-2 bg-zinc-800 rounded-full border border-zinc-700 group-hover:border-[#00ff41] group-hover:text-[#00ff41] transition-colors"
                initial={isTouchDevice ? { opacity: 0, y: 10 } : { opacity: 0 }}
                animate={{ opacity: 1, y: 0 }}
                transition={prefersReducedMotion ? { duration: 0 } : { delay: techIndex * 0.05, duration: 0.2 }}
              >
                {tech}
              </motion.span>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );

  if (isTouchDevice) {
    return (
      <motion.div
        className="group min-h-[48px]"
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ delay: index * 0.2 }}
      >
        {content}
      </motion.div>
    );
  }

  return (
    <motion.div
      className="group cursor-pointer"
      initial={{ opacity: 0, x: -50 }}
      whileInView={{ opacity: 1, x: 0 }}
      whileHover={{ x: 20 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.2 }}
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
    <section id="faire" className="min-h-[100svh] flex items-center justify-center px-4">
      <div className="max-w-7xl mx-auto w-full">
        <div className="space-y-12 sm:space-y-16">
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
