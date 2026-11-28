import type { Metadata } from 'next';
import { Analytics } from '@vercel/analytics/next';
import './globals.css';

import { SITE_URL } from './site-config';

const googleVerification =
  process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ??
  '93rgvPOVa9HXsbKBNZe4eGSfqnRRtXQJ-ODONtnlv1U';

const siteDescription =
  'Abhishek Majumdar is building Pal, an app that helps friends in London find things to do and make plans together.';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Abhishek Majumdar | Startups, Products and Writing',
    template: '%s | Abhishek Majumdar',
  },
  description: siteDescription,
  alternates: {
    canonical: '/',
  },
  authors: [{ name: 'Abhishek Majumdar', url: SITE_URL }],
  creator: 'Abhishek Majumdar',
  keywords: [
    'Abhishek Majumdar',
    'startups',
    'product building',
    'Pal',
    'HomePlate',
    'Twenty',
    'startup writing',
  ],
  openGraph: {
    title: 'Abhishek Majumdar | Startups, Products and Writing',
    description: siteDescription,
    type: 'website',
    url: '/',
    siteName: 'Abhishek Majumdar',
    locale: 'en_GB',
    images: [
      {
        url: '/og.png',
        width: 1733,
        height: 908,
        alt: 'Abhishek Majumdar, learning how interesting businesses get built.',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Abhishek Majumdar | Startups, Products and Writing',
    description: siteDescription,
    images: ['/og.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  verification: googleVerification
    ? {
        google: googleVerification,
      }
    : undefined,
  icons: {
    icon: '/favicon.svg',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
