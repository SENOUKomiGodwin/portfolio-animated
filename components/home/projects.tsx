'use client';

import { useState } from 'react';
import Link from 'next/link';
import { siteData } from '@/content/site-data';

const filters = [
  ['all', 'Tous'],
  ['web', 'Web'],
  ['desktop', 'Desktop'],
] as const;

export function Projects() {
  const [filter, setFilter] = useState<string>('all');

  return (
    <section id="projets">
      <div className="w">
        <div className="k">01 · Projets choisis</div>
        <h2>Le code qui<br /><em>parle.</em></h2>
        <div className="f">
          {filters.map(([id, label]) => (
            <button key={id} type="button" className={filter === id ? 'on' : ''} onClick={() => setFilter(id)}>
              {label}
            </button>
          ))}
        </div>
        <div className="grid">
          {siteData.projects.map((p, i) => {
            const shot = <img src={p.image} alt={`Capture du projet ${p.title}`} />;
            return (
              <article key={p.slug} className="card" hidden={filter !== 'all' && p.category !== filter}>
                {p.demo ? (
                  <a className="shot live" href={p.demo} target="_blank" rel="noopener noreferrer" aria-label={`Ouvrir le site ${p.title}`}>
                    {shot}
                    <b>Visiter le site ↗</b>
                  </a>
                ) : (
                  <div className="shot">{shot}</div>
                )}
                <div className="meta">
                  <span className="num">{String(i + 1).padStart(2, '0')}</span>
                  <div>
                    <h3>{p.title}</h3>
                    <small>{p.note ? `Projet d’équipe · ${p.note}` : p.category === 'desktop' ? 'Application desktop' : 'Application web'}</small>
                  </div>
                </div>
                <p>{p.description}</p>
                <ul>{p.stack.map((t) => <li key={t}>{t}</li>)}</ul>
                <Link className="code" href={`/projets/${p.slug}`}>Voir les détails <span className="a">→</span></Link>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
