import type { Metadata, Viewport } from 'next';
import { EB_Garamond, Inter } from 'next/font/google';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Analytics } from '@vercel/analytics/next';
import { site } from '@/lib/site';
import './globals.css';

const serif = EB_Garamond({ subsets: ['latin'], weight: ['400', '500', '600'], style: ['normal', 'italic'], variable: '--font-serif', display: 'swap' });
const sans = Inter({ subsets: ['latin'], variable: '--font-sans', display: 'swap' });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: 'Coaching für Klarheit und Orientierung | Sebastian Fehmer',
    template: '%s | Sebastian Fehmer Coaching',
  },
  description:
    'Coaching und Sparring für Menschen und Führungskräfte in Veränderung: ruhig, strukturiert und auf Augenhöhe. In Isen und online.',
  manifest: '/site.webmanifest',
  openGraph: { type: 'website', locale: 'de_DE', siteName: site.name },
};

export const viewport: Viewport = { themeColor: '#495A58' };

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  '@id': `${site.url}/#business`,
  name: site.name,
  url: site.url,
  image: `${site.url}/opengraph-image.jpg`,
  logo: `${site.url}/brand/logo-primary.svg`,
  email: site.email,
  telephone: '+49 170 4713109',
  description: 'Coaching und Sparring für Menschen und Führungskräfte in Veränderung. In Isen und online.',
  address: {
    '@type': 'PostalAddress',
    streetAddress: site.street,
    postalCode: '84424',
    addressLocality: 'Isen',
    addressRegion: 'Bayern',
    addressCountry: 'DE',
  },
  areaServed: [
    { '@type': 'AdministrativeArea', name: 'Landkreis Erding' },
    { '@type': 'Country', name: 'Deutschland' },
  ],
  founder: { '@type': 'Person', name: 'Sebastian Fehmer', jobTitle: 'Coach' },
  knowsLanguage: 'de',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="de" className={`${serif.variable} ${sans.variable}`}>
      <body>
        <a className="skip-link" href="#main">
          Zum Inhalt springen
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <Analytics />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
