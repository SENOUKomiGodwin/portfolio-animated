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
  const easeOut = [0.16, 1, 0.3, 1] as const;
  const easeInOut = [0.65, 0, 0.35, 1] as const;

  return (
    <>
      {/* Minimal Navbar - Clean top bar */}
      <nav className="fixed top-0 left-0 right-0 z-50 px-6 sm:px-8 py-6 flex justify-between items-center bg-zinc-950/80 backdrop-blur-xl border-b border-zinc-800">
        <Link
          href="/"
          className="text-base font-medium flex items-center gap-2 text-zinc-100 hover:text-white transition-colors"
          onMouseEnter={() => setIsHoveringLogo(true)}
          onMouseLeave={() => setIsHoveringLogo(false)}
        >
          <span>{brandMain}</span>
          <motion.span
            animate={{ letterSpacing: isHoveringLogo ? '0.1em' : '0em' }}
            transition={{ duration: 0.3, ease: easeOut as any }}
            className="text-zinc-500"
          >
            &lt;/&gt;
          </motion.span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {menuLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-sm font-medium transition-colors ${
                isHomePage && link.href === `#${activeSection}`
                  ? 'text-zinc-100'
                  : 'text-zinc-500 hover:text-zinc-100'
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Hamburger Button */}
        <MagneticButton
          onClick={() => setIsOpen(true)}
          className="md:hidden w-8 h-8 flex items-center justify-center text-zinc-400 hover:text-white transition-colors"
        >
          <List size={20} weight="light" />
        </MagneticButton>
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
                        ? 'text-[#6366f1]'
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
