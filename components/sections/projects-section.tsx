'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useTransform } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Link from 'next/link';
import { siteData } from '@/content/site-data';
import { BrowserMockup } from '@/components/mockups/browser-mockup';
import { DesktopMockup } from '@/components/mockups/desktop-mockup';
import { PhoneMockup } from '@/components/mockups/phone-mockup';
import { ArrowUpRight } from '@phosphor-icons/react';

gsap.registerPlugin(ScrollTrigger);

interface ProjectCardProps {
  project: typeof siteData.projects[0];
  index: number;
}

function ProjectCard({ project, index }: ProjectCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  const getMockup = () => {
    if (project.slug === 'agritogo') return <BrowserMockup />;
    if (project.slug === 'edupaie') return <DesktopMockup />;
    if (project.slug === 'bidapp') return <PhoneMockup />;
    return null;
  };

  const getImagePath = () => {
    const slugMap: Record<string, string> = {
      'agritogo': 'agritogo.png',
      'edupaie': 'Edupaie.png',
      'bidapp': 'bidapp.png'
    };
    return `/projects/${slugMap[project.slug] || ''}`;
  };

  const hasImage = ['agritogo', 'edupaie', 'bidapp'].includes(project.slug);

  const imageX = useTransform(mouseX, [0, 600], [-15, 15]);
  const imageY = useTransform(mouseY, [0, 600], [-15, 15]);

  // Premium easing curves (array format for Framer Motion)
  const easeOut = [0.23, 1, 0.32, 1] as const;
  const easeInOut = [0.77, 0, 0.175, 1] as const;

  return (
    <div className="w-[85vw] sm:w-[75vw] md:w-[70vw] lg:w-[65vw] flex-shrink-0">
      {/* Double-Bezel Project Card */}
      <motion.div
        className="relative bg-black/50 backdrop-blur-2xl border border-white/10 p-8 sm:p-10 md:p-12 lg:p-14 rounded-[2rem] cursor-pointer group"
        style={{ 
          transform: isHovered ? 'scale(1.02)' : 'scale(1)',
        }}
        transition={{ duration: 0.4, ease: easeOut as any }}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Inner highlight */}
        <div className="absolute inset-0 rounded-[2rem] shadow-[inset_0_1px_1px_rgba(255,255,255,0.15)] pointer-events-none" />
        
        <Link href={`/projets/${project.slug}`} className="absolute inset-0 z-10" />

        <div className="relative z-20">
          <div className="absolute top-6 right-6 text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-black text-zinc-700 group-hover:text-[#FF3B30] transition-colors">
            0{index + 1}
          </div>

          {project.type?.includes('Contribution') && (
            <div className="absolute top-6 left-6 px-4 py-2 bg-[#FF3B30]/20 border border-[#FF3B30]/50 text-[#FF3B30] text-xs sm:text-sm font-black rounded-full uppercase tracking-wider">
              Contribution
            </div>
          )}

          <div className="aspect-video bg-zinc-950 rounded-2xl mb-8 sm:mb-10 overflow-hidden border border-zinc-800">
            <motion.div
              style={{ x: imageX, y: imageY }}
              transition={{ type: 'spring', stiffness: 120, damping: 20 }}
            >
              {hasImage ? (
                <img
                  src={getImagePath()}
                  alt={project.slug}
                  className="w-full h-full object-cover"
                />
              ) : (
                getMockup()
              )}
            </motion.div>
          </div>

          <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black mb-6 sm:mb-8 uppercase tracking-tight">
            {project.slug.charAt(0).toUpperCase() + project.slug.slice(1)}
          </h2>

          <p className="text-lg sm:text-xl text-zinc-400 mb-6 sm:mb-8 leading-relaxed max-w-3xl">
            {project.description}
          </p>

          <div className="flex flex-wrap gap-3 sm:gap-4 mb-8 sm:mb-10">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="text-base sm:text-lg px-4 py-2 bg-zinc-900 rounded-2xl border border-zinc-800 text-zinc-400 group-hover:border-[#FF3B30]/50 group-hover:text-[#FF3B30] transition-colors"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="flex gap-4 sm:gap-6 flex-wrap relative z-20">
            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 border border-zinc-700 rounded-full font-medium hover:bg-zinc-800 transition-colors text-base sm:text-lg"
              >
                Voir la démo
              </a>
            )}
            <a
              href={project.code}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#FF3B30] text-zinc-950 rounded-full font-medium hover:bg-[#CC2F26] transition-colors text-base sm:text-lg"
            >
              Voir le code
              <ArrowUpRight size={20} weight="bold" />
            </a>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export function ProjectsSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const section = sectionRef.current;
      const container = containerRef.current;

      if (!section || !container) return;

      const panels = gsap.utils.toArray('.project-panel');

      gsap.to(panels, {
        xPercent: -100 * (panels.length - 1),
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          pin: true,
          scrub: 1,
          end: () => '+=' + container.offsetWidth,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="projets" ref={sectionRef} className="min-h-[100dvh] overflow-hidden py-16">
      <div className="mb-12 sm:mb-16 px-4 pt-8">
        <span className="text-xs text-zinc-600 font-mono tracking-widest">PROJECTS</span>
      </div>

      <div ref={containerRef} className="flex gap-6 sm:gap-8 lg:gap-20 px-4">
        {siteData.projects.map((project, index) => (
          <div key={project.slug} className="project-panel flex-shrink-0">
            <ProjectCard project={project} index={index} />
          </div>
        ))}
      </div>
    </section>
  );
}
