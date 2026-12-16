import Script from 'next/script';
import './template.css';
import './site.css';
import { Nav, Footer } from '../components/Chrome';
import Consent from '../components/Consent';
import { motionGate } from '../lib/motion-gate';
import { site } from '../lib/site';

export const metadata = {
  metadataBase: site.url ? new URL(site.url) : undefined,
  title: { default: 'Reserved Route | Google Ads and Meta ads agency in Helsinki', template: '%s | Reserved Route' },
  description: 'Google Ads and Meta ads for small service businesses, run from Helsinki. Flat monthly fees from $599 and a free 20-minute ad audit.',
  icons: { icon: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' fill='%23fe7141'/%3E%3Ctext x='16' y='22' font-family='Arial' font-size='15' font-weight='700' text-anchor='middle' fill='%230b0b0b'%3ERR%3C/text%3E%3C/svg%3E" },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: motionGate }} /></head>
      <body>
        <Nav />
        <main>{children}</main>
        <Footer />
        <Consent />
        <Script src="/motion.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
