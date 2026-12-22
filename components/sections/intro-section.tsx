'use client';

import { motion } from 'framer-motion';
import { useRef } from 'react';
import { AnimatedHighlight } from '@/components/animated-highlight';
import { siteData } from '@/content/site-data';

export function IntroSection() {
  const bio = siteData.bio;
  const words = bio.split(' ');

  // Premium easing curves (array format for Framer Motion)
  const easeOut = [0.23, 1, 0.32, 1] as const;
  const easeInOut = [0.77, 0, 0.175, 1] as const;

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.04
      }
    }
  };

  const wordVariants = {
    hidden: { opacity: 0.4, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <section id="intro" className="min-h-[100dvh] flex items-center justify-center px-4 py-24">
      <div className="max-w-7xl mx-auto w-full">
        <div className="space-y-16 md:space-y-24">
          {/* Kinetic Typography - Staggered word reveal with premium motion */}
          <motion.div
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-black leading-tight tracking-tight uppercase"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
          >
            {words.map((word, index) => {
              const isKeyword = word.toLowerCase().includes('fullstack') || word.toLowerCase().includes('applications');
              return (
                <motion.span
                  key={index}
                  className="inline-block mr-3 sm:mr-4"
                  variants={wordVariants}
                  transition={{ duration: 0.8, ease: easeOut as any }}
                >
                  {isKeyword ? (
                    <AnimatedHighlight>
                      {word}
                    </AnimatedHighlight>
                  ) : (
                    word
                  )}
                </motion.span>
              );
            })}
          </motion.div>

          {/* Meta Strip - Premium mono styling with generous spacing */}
          <div className="space-y-3 text-xs sm:text-sm font-mono text-zinc-600 border-t border-zinc-800 pt-8">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1, ease: easeOut as any }}
            >
              FILE 01 — About
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.15, ease: easeOut as any }}
            >
              {siteData.location}
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2, ease: easeOut as any }}
            >
              {siteData.availability}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
