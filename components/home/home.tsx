'use client';

import { useEffect, useRef } from 'react';
import { siteData } from '@/content/site-data';
import { ContactForm } from '@/components/contact-form';
import { Projects } from './projects';
import { startEffects } from './effects';

const { skills } = siteData;
const stack = [...skills.frameworks, ...skills.languages, ...skills.databases, ...skills.tools];

const services = [
  ['01', 'Applications web', 'React · Next.js · Laravel · NestJS · TypeScript · Tailwind CSS'],
  ['02', 'Applications mobiles', 'Flutter'],
  ['03', 'Applications desktop', 'Python · PySide6'],
  ['04', 'Bases de données', skills.databases.join(' · ')],
  ['05', 'Outils', skills.tools.join(' · ')],
];

export function Home() {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => startEffects(ref.current!), []);

  return (
    <main className="v2" ref={ref}>
      <div id="boot" aria-hidden="true">&lt;/&gt;</div>

      <header className="hero" id="top">
        <div className="ghost" aria-hidden="true">Portfolio</div>
        <div className="w hg">
          <div className="hi">
            <div className="hello">Salut, moi c’est</div>
            <h1>Godwin<em>.</em></h1>
            <div className="role">Komi Godwin SENOU · Développeur fullstack</div>
            <p className="t">Je crée des applications web, mobiles et desktop depuis {siteData.location}.</p>
            <a className="btn" href="#projets">Voir mes projets <span className="a">→</span></a>
            <a className="btn o" href="#contact">Me contacter</a>
          </div>
          <div className="photo">
            <img src="/godwin.webp" alt="SENOU Komi Godwin, développeur fullstack à Lomé" />
          </div>
        </div>
      </header>

      <Projects />

      <div className="mq" aria-hidden="true">
        <div>{[...stack, ...stack].map((s, i) => <span key={i}>{s}</span>)}</div>
      </div>

      <section id="faire">
        <div className="w two">
          <div>
            <div className="k">02 · Ce que je fais</div>
            <h2>De l’idée<br /><em>au produit.</em></h2>
            <div className="quote">Web, mobile, desktop<br />et bases de données.</div>
          </div>
          <ol>
            {services.map(([n, title, text]) => (
              <li key={n}><b>{n}</b><h3>{title}</h3><p>{text}</p></li>
            ))}
          </ol>
        </div>
      </section>

      <section id="contact">
        <div className="w two">
          <div>
            <div className="k">03 · Contact</div>
            <h2>Travaillons<br />ensemble<em>.</em></h2>
            <p className="lead">{siteData.availability}</p>
            <a className="btn" href={`https://wa.me/${siteData.whatsapp}`} target="_blank" rel="noopener noreferrer">WhatsApp</a>
            <a className="btn o" href={`mailto:${siteData.email}`}>{siteData.email}</a>
            {siteData.linkedin && (
              <a className="btn o" href={siteData.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn <span className="a">↗</span></a>
            )}
            <a className="btn o" href={siteData.github} target="_blank" rel="noopener noreferrer">GitHub <span className="a">↗</span></a>
          </div>
          <ContactForm />
        </div>
      </section>

      <footer>
        <div className="w">© {new Date().getFullYear()} {siteData.fullName} · {siteData.location}</div>
      </footer>
    </main>
  );
}
