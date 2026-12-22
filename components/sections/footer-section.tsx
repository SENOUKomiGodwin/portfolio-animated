'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { siteData } from '@/content/site-data';
import { getWhatsAppLink, getMailtoLink, getLinkedInLink } from '@/lib/contact-links';
import { ArrowUp } from '@phosphor-icons/react';

export function FooterSection() {
  const footerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: footerRef,
    offset: ['start end', 'end end']
  });

  const fillProgress = useTransform(scrollYProgress, [0, 1], [0, 1]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const brand = siteData.brand;
  const brandMain = brand.split('<')[0];

  const whatsappLink = getWhatsAppLink();
  const mailtoLink = getMailtoLink();
  const linkedinLink = getLinkedInLink();

  // Premium easing curves (array format for Framer Motion)
  const easeOut = [0.23, 1, 0.32, 1] as const;
  const easeInOut = [0.77, 0, 0.175, 1] as const;

  return (
    <footer ref={footerRef} className="py-16 sm:py-20 lg:py-24 px-4 border-t border-zinc-800">
      <div className="max-w-7xl mx-auto w-full">
        <div className="mb-12 sm:mb-16 relative overflow-hidden">
          <motion.h1
            className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl xl:text-[10rem] font-black tracking-tight text-zinc-800 uppercase"
          >
            {brandMain}
            <span className="text-[#FF3B30]">&lt;/&gt;</span>
          </motion.h1>
          <motion.div
            className="absolute top-0 left-0 h-full bg-[#FF3B30]/10 pointer-events-none"
            style={{ scaleX: fillProgress, transformOrigin: 'left' }}
          />
        </div>

        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 sm:gap-8">
          <div className="flex flex-col sm:flex-row gap-4 sm:gap-8">
            <motion.p
              className="text-zinc-500 text-sm sm:text-base"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: easeOut as any }}
            >
              © 2026 {siteData.fullName}
            </motion.p>

            <motion.div
              className="flex gap-6 sm:gap-8"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1, ease: easeOut as any }}
            >
              {mailtoLink && (
                <a
                  href={mailtoLink}
                  className="text-zinc-500 hover:text-[#FF3B30] transition-colors text-sm sm:text-base"
                >
                  Email
                </a>
              )}
              {whatsappLink && (
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-zinc-500 hover:text-[#FF3B30] transition-colors text-sm sm:text-base"
                >
                  WhatsApp
                </a>
              )}
              {linkedinLink && (
                <a
                  href={linkedinLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-zinc-500 hover:text-[#FF3B30] transition-colors text-sm sm:text-base"
                >
                  LinkedIn
                </a>
              )}
            </motion.div>
          </div>

          <motion.button
            onClick={scrollToTop}
            className="flex items-center gap-2 text-zinc-400 hover:text-[#FF3B30] transition-colors text-sm sm:text-base"
            whileHover={{ y: -3 }}
            whileTap={{ y: 0 }}
            transition={{ duration: 0.3, ease: easeOut as any }}
          >
            Remonter
            <motion.span
              animate={{ y: [0, -4, 0] }}
              transition={{ duration: 1.2, repeat: Infinity, ease: easeInOut as any }}
            >
              <ArrowUp size={16} weight="bold" />
            </motion.span>
          </motion.button>
        </div>
      </div>
    </footer>
  );
}
