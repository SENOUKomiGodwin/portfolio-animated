'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { MagneticButton } from './magnetic-button';
import { siteConfig } from '@/lib/site.config';
import { List, X } from '@phosphor-icons/react';

export function Nav() {
  const [isOpen, setIsOpen] = useState(false);
  const [isHoveringLogo, setIsHoveringLogo] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const brand = siteConfig.brand;
  const pathname = usePathname();

  const links = [
    { label: 'Accueil', href: '/' },
    { label: 'Projets', href: '/projets' },
    { label: 'À propos', href: '/a-propos' },
    { label: 'Contact', href: '/contact' },
  ];

  const landingLinks = [
    { label: 'Intro', href: '#intro' },
    { label: 'Ce que je fais', href: '#faire' },
    { label: 'Projets', href: '#projets' },
    { label: 'Stack', href: '#stack' },
    { label: 'Contact', href: '#contact' },
  ];

  const isHomePage = pathname === '/';
  const menuLinks = isHomePage ? landingLinks : links;

  useEffect(() => {
    if (!isHomePage) return;

    const sections = ['intro', 'faire', 'projets', 'stack', 'contact'];

    const handleScroll = () => {
      const scrollPosition = window.scrollY + window.innerHeight / 2;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { top, bottom } = element.getBoundingClientRect();
          const absoluteTop = top + window.scrollY;
          const absoluteBottom = bottom + window.scrollY;

          if (scrollPosition >= absoluteTop && scrollPosition < absoluteBottom) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, [isHomePage]);

  const brandMain = brand.split('<')[0];

  // Custom cubic-bezier for premium feel (array format for Framer Motion)
  const easeOut = [0.23, 1, 0.32, 1] as const;
  const easeInOut = [0.77, 0, 0.175, 1] as const;

  return (
    <>
      {/* Floating Glass Pill Navbar - Detached from top */}
      <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-50">
        <motion.div
          className="relative bg-black/40 backdrop-blur-3xl border border-white/10 rounded-full px-6 py-3 flex items-center gap-6 shadow-[0_8px_32px_rgba(0,0,0,0.3)]"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: easeOut as any }}
        >
          {/* Inner highlight */}
          <div className="absolute inset-0 rounded-full shadow-[inset_0_1px_1px_rgba(255,255,255,0.15)] pointer-events-none" />
          
          <Link
            href="/"
            className="text-sm font-medium flex items-center gap-1.5 text-zinc-100 hover:text-white transition-colors"
            onMouseEnter={() => setIsHoveringLogo(true)}
            onMouseLeave={() => setIsHoveringLogo(false)}
          >
            <span>{brandMain}</span>
            <motion.span
              animate={{ letterSpacing: isHoveringLogo ? '0.15em' : '0em' }}
              transition={{ duration: 0.4, ease: easeOut as any }}
              className="text-[#00ff41]"
            >
              &lt;/&gt;
            </motion.span>
          </Link>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-6">
            {menuLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-xs font-medium transition-colors ${
                  isHomePage && link.href === `#${activeSection}`
                    ? 'text-[#00ff41]'
                    : 'text-zinc-400 hover:text-zinc-100'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Hamburger Button - Magnetic & Morphing */}
          <MagneticButton
            onClick={() => setIsOpen(true)}
            className="md:hidden w-8 h-8 flex items-center justify-center text-zinc-400 hover:text-white transition-colors"
          >
            <List size={20} weight="light" />
          </MagneticButton>
        </motion.div>
      </nav>

      {/* Fullscreen Menu Expansion - Staggered Mask Reveal */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: easeOut as any }}
            className="fixed inset-0 z-[60] bg-zinc-950/95 backdrop-blur-3xl flex items-center justify-center"
          >
            {/* Close Button */}
            <MagneticButton
              onClick={() => setIsOpen(false)}
              className="absolute top-8 right-8 w-10 h-10 flex items-center justify-center text-zinc-400 hover:text-white transition-colors"
            >
              <X size={24} weight="light" />
            </MagneticButton>

            {/* Staggered Navigation Links */}
            <div className="flex flex-col gap-6 px-4">
              {menuLinks.map((link, index) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, y: 48 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 48 }}
                  transition={{ 
                    duration: 0.6, 
                    delay: index * 0.08,
                    ease: easeOut as any 
                  }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className={`text-5xl md:text-7xl font-bold transition-colors ${
                      isHomePage && link.href === `#${activeSection}`
                        ? 'text-[#00ff41]'
                        : 'text-zinc-100 hover:text-zinc-400'
                    }`}
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
