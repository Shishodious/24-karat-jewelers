import type {Metadata, Viewport} from 'next';
import {Albert_Sans, Bodoni_Moda, Martian_Mono} from 'next/font/google';
import {brand} from '@/app/lib/site';
import '../film/film.css';

// The Deep End is its own root layout: Tailwind and the film's night-water theme load here only,
// so they never touch the paper-white pages of the main site.
const display = Bodoni_Moda({
  variable: '--font-bodoni',
  subsets: ['latin'],
  style: ['normal', 'italic'],
  axes: ['opsz'],
});
const sans = Albert_Sans({variable: '--font-albert', subsets: ['latin'], weight: ['300', '400', '500', '600']});
const mono = Martian_Mono({variable: '--font-martian', subsets: ['latin'], weight: ['300', '400']});

export const metadata: Metadata = {
  metadataBase: new URL(brand.url),
  title: 'The Deep End · 24 Karat Mahima Jewellers',
  description:
    'The Deep End by 24 Karat Mahima Jewellers: pear-cut Paraíba tourmaline in 18K white gold. Earrings, pendant and ring.',
};

export const viewport: Viewport = {themeColor: '#060809'};

export default function FilmLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en-IN" className={`${display.variable} ${sans.variable} ${mono.variable}`}>
      <head>
        <link rel="preload" as="image" href="/frames/d/c001.webp" fetchPriority="high" />
      </head>
      <body>{children}</body>
    </html>
  );
}
