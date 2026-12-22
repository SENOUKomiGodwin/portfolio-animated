'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { siteData } from '@/content/site-data';

export function StackSection() {
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start']
  });

  // Velocity-based scroll - smoother with easeOut
  const x1 = useTransform(scrollYProgress, [0, 1], ['0%', '-60%']);
  const x2 = useTransform(scrollYProgress, [0, 1], ['-60%', '0%']);

  const allTechnologies = [
    ...siteData.skills.languages,
    ...siteData.skills.frameworks,
    ...siteData.skills.databases,
    ...siteData.skills.tools
  ];

  const marquee1 = [...allTechnologies, ...allTechnologies];
  const marquee2 = [...allTechnologies.reverse(), ...allTechnologies.reverse()];

  const title = 'Stack';
  const letters = title.split('');

  // Premium easing curves (array format for Framer Motion)
  const easeOut = [0.16, 1, 0.3, 1] as const;

  return (
    <section
      id="stack"
      ref={sectionRef}
      className="min-h-[100dvh] flex flex-col items-center justify-center px-4 py-24"
    >
      <motion.div
        className="mb-16 sm:mb-20"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: easeOut as any }}
      >
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-semibold tracking-tight">
          {letters.map((letter, index) => (
            <motion.span
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08, duration: 0.8, ease: easeOut as any }}
            >
              {letter}
            </motion.span>
          ))}
        </h1>
      </motion.div>

      <div className="w-full overflow-hidden mb-10">
        <motion.div
          style={{ x: x1 }}
          className="flex gap-10 sm:gap-14 lg:gap-20 whitespace-nowrap"
        >
          {marquee1.map((tech, index) => (
            <span
              key={`${tech}-${index}`}
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-medium text-zinc-600 tracking-tight"
            >
              {tech}
            </span>
          ))}
        </motion.div>
      </div>

      <div className="w-full overflow-hidden">
        <motion.div
          style={{ x: x2 }}
          className="flex gap-10 sm:gap-14 lg:gap-20 whitespace-nowrap"
        >
          {marquee2.map((tech, index) => (
            <span
              key={`${tech}-${index}`}
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-medium text-zinc-600 tracking-tight"
            >
              {tech}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
