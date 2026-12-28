import type { Metadata } from 'next';
import { siteData } from '@/content/site-data';

export const SITE_NAME = siteData.fullName;
export const HOME_TITLE = `${siteData.fullName} (Win_ner) — Développeur fullstack à Lomé`;
export const HOME_DESCRIPTION =
  'Portfolio de SENOU Komi Godwin (Win_ner), développeur fullstack à Lomé, Togo : applications web, mobiles et desktop. Projets, compétences et contact.';

const image = {
  url: '/og.jpg',
  width: 1200,
  height: 630,
  alt: `${siteData.fullName}, développeur fullstack à Lomé`,
};

// Next remplace l'objet openGraph en entier d'une page à l'autre :
// chaque page doit donc repasser par cette fonction.
export function pageMetadata(path: string, title: string, description: string): Metadata {
  const fullTitle = path === '/' ? title : `${title} | ${SITE_NAME}`;
  return {
    title: { absolute: fullTitle },
    description,
    alternates: { canonical: path },
    openGraph: {
      title: fullTitle,
      description,
      url: path,
      siteName: SITE_NAME,
      locale: 'fr_FR',
      type: 'website',
      images: [image],
    },
    twitter: { card: 'summary_large_image', title: fullTitle, description, images: [image.url] },
  };
}

export const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ProfilePage',
  url: siteData.url,
  mainEntity: {
    '@type': 'Person',
    '@id': `${siteData.url}/#person`,
    name: siteData.fullName,
    alternateName: ['Komi Godwin SENOU', 'Godwin SENOU', 'Win_ner'],
    givenName: 'Komi Godwin',
    familyName: 'SENOU',
    jobTitle: 'Développeur fullstack',
    description: siteData.bio,
    url: siteData.url,
    image: `${siteData.url}/godwin.webp`,
    email: `mailto:${siteData.email}`,
    address: { '@type': 'PostalAddress', addressLocality: 'Lomé', addressCountry: 'TG' },
    knowsAbout: [...siteData.skills.languages, ...siteData.skills.frameworks, ...siteData.skills.databases],
    sameAs: [siteData.github, siteData.linkedin].filter(Boolean),
  },
};
