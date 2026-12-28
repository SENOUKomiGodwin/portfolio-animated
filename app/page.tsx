import type { Metadata } from 'next';
import { Home } from '@/components/home/home';
import { HOME_DESCRIPTION, HOME_TITLE, pageMetadata, personJsonLd } from '@/lib/seo';

export const metadata: Metadata = pageMetadata('/', HOME_TITLE, HOME_DESCRIPTION);

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd).replace(/</g, '\\u003c') }}
      />
      <Home />
    </>
  );
}
