'use client';

import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { EditorFrame } from '@/components/editor-frame';
import { MagneticButton } from '@/components/magnetic-button';
import { siteData } from '@/content/site-data';
import { getWhatsAppLink, getMailtoLink, getLinkedInLink } from '@/lib/contact-links';
import { Envelope, Copy, WhatsappLogo, LinkedinLogo, GithubLogo } from '@phosphor-icons/react';

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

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

  const handleCopyEmail = async () => {
    await navigator.clipboard.writeText(siteData.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const whatsappLink = getWhatsAppLink();
  const mailtoLink = getMailtoLink();
  const linkedinLink = getLinkedInLink();

  const lines = ["LET'S WORK", 'TOGETHER'];

  return (
    <section id="contact" className="min-h-[100dvh] flex items-center justify-center px-4 py-24">
      <div className="max-w-7xl mx-auto w-full">
        <div className="space-y-12 sm:space-y-16">
          <div className="space-y-6 sm:space-y-8">
            {lines.map((line, index) => (
              <motion.h1
                key={index}
                className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-black tracking-tight uppercase"
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.15, ease: easeOut as any }}
              >
                {line}
              </motion.h1>
            ))}
          </div>

          <div className="space-y-8 sm:space-y-10">
            <div className="flex flex-wrap gap-4 sm:gap-6">
              {/* Email Double-Bezel Card */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1, ease: easeOut as any }}
                className="flex items-center gap-3"
              >
                {mailtoLink ? (
                  <EditorFrame label="EMAIL">
                    <a
                      href={mailtoLink}
                      className="inline-flex items-center gap-3 px-6 py-3 bg-[#FF3B30] text-zinc-950 rounded-full font-medium hover:bg-[#CC2F26] transition-colors text-sm sm:text-base"
                    >
                      <Envelope size={20} weight="light" />
                      {siteData.email}
                    </a>
                  </EditorFrame>
                ) : (
                  <span className="text-zinc-600 text-sm">Email non configuré</span>
                )}
                <MagneticButton
                  onClick={handleCopyEmail}
                  className="inline-flex items-center justify-center w-12 h-12 bg-black/30 backdrop-blur border border-white/10 rounded-full hover:bg-black/50 transition-colors text-zinc-400 hover:text-white"
                >
                  {copied ? (
                    !prefersReducedMotion ? (
                      <motion.span
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="text-[#FF3B30]"
                      >
                        <Copy size={18} weight="bold" />
                      </motion.span>
                    ) : (
                      <Copy size={18} weight="bold" className="text-[#FF3B30]" />
                    )
                  ) : (
                    <Copy size={18} weight="light" />
                  )}
                </MagneticButton>
              </motion.div>

              {/* WhatsApp Double-Bezel Card */}
              {whatsappLink && (
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.2, ease: easeOut as any }}
                >
                  <EditorFrame label="WHATSAPP">
                    <a
                      href={whatsappLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-3 px-6 py-3 border border-zinc-700 rounded-full font-medium hover:bg-zinc-800 transition-colors text-sm sm:text-base"
                    >
                      <WhatsappLogo size={20} weight="light" />
                      WhatsApp
                    </a>
                  </EditorFrame>
                </motion.div>
              )}

              {/* LinkedIn Double-Bezel Card */}
              {linkedinLink && (
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.3, ease: easeOut as any }}
                >
                  <EditorFrame label="LINKEDIN">
                    <a
                      href={linkedinLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-3 px-6 py-3 border border-zinc-700 rounded-full font-medium hover:bg-zinc-800 transition-colors text-sm sm:text-base"
                    >
                      <LinkedinLogo size={20} weight="light" />
                      LinkedIn
                    </a>
                  </EditorFrame>
                </motion.div>
              )}

              {/* GitHub Double-Bezel Card */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.4, ease: easeOut as any }}
              >
                <EditorFrame label="GITHUB">
                  <a
                    href={siteData.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-3 px-6 py-3 border border-zinc-700 rounded-full font-medium hover:bg-zinc-800 transition-colors text-sm sm:text-base"
                  >
                    <GithubLogo size={20} weight="light" />
                    GitHub
                  </a>
                </EditorFrame>
              </motion.div>
            </div>

            <motion.p
              className="text-zinc-500 text-sm sm:text-base font-mono tracking-wide"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.5, ease: easeOut as any }}
            >
              {siteData.availability}
            </motion.p>
          </div>
        </div>
      </div>
    </section>
  );
}
