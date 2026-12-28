import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';
import { Preloader } from "@/components/preloader";
import { Marquee } from "@/components/marquee";
import { ScrollReveal } from "@/components/scroll-reveal";
import { LenisProvider } from "@/components/providers";
import { PageTransition } from "@/components/page-transition";
import { ContactForm } from "@/components/contact-form";
import { siteData } from "@/content/site-data";
import { getWhatsAppLink, getMailtoLink, getLinkedInLink } from "@/lib/contact-links";

export const metadata: Metadata = pageMetadata(
  '/contact',
  'Contact',
  "Contacter SENOU Komi Godwin, développeur fullstack à Lomé : formulaire, WhatsApp, e-mail et LinkedIn.",
);

export default function ContactPage() {
  const whatsappLink = getWhatsAppLink();
  const mailtoLink = getMailtoLink();
  const linkedinLink = getLinkedInLink();

  return (
    <LenisProvider>
      <Preloader />
      <PageTransition>
        <section className="min-h-screen flex items-center justify-center px-4 sm:px-6 pt-20 pb-12">
          <div className="max-w-4xl mx-auto w-full">
            <ScrollReveal>
              <div className="mb-4">
                <span className="text-xs text-zinc-600 font-mono">CONTACT · Form</span>
              </div>
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-8xl xl:text-9xl font-bold tracking-tight mb-8 sm:mb-12">
                Contact
              </h1>
            </ScrollReveal>

            <div className="grid md:grid-cols-2 gap-8 md:gap-12">
              <ScrollReveal delay={0.1}>
                <div className="space-y-4 sm:space-y-6">
                  <p className="text-base sm:text-lg text-zinc-400 leading-relaxed">
                    {siteData.availability}
                  </p>

                  <div className="space-y-3 sm:space-y-4">
                    {mailtoLink && (
                      <a
                        href={mailtoLink}
                        className="block text-lg sm:text-xl md:text-2xl hover:text-[#ff4d5e] transition-colors break-words"
                      >
                        {siteData.email}
                      </a>
                    )}
                    <a
                      href={siteData.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block text-lg sm:text-xl md:text-2xl hover:text-[#ff4d5e] transition-colors"
                    >
                      GitHub
                    </a>
                    {linkedinLink && (
                      <a
                        href={linkedinLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block text-lg sm:text-xl md:text-2xl hover:text-[#ff4d5e] transition-colors"
                      >
                        LinkedIn
                      </a>
                    )}
                    {whatsappLink && (
                      <a
                        href={whatsappLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block text-lg sm:text-xl md:text-2xl hover:text-[#ff4d5e] transition-colors"
                      >
                        WhatsApp
                      </a>
                    )}
                  </div>
                </div>
              </ScrollReveal>

              <ScrollReveal delay={0.2}>
                <ContactForm />
              </ScrollReveal>
            </div>
          </div>
        </section>
        <Marquee />
      </PageTransition>
    </LenisProvider>
  );
}
