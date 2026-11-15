import type { Metadata } from 'next';
import { Analytics } from '@vercel/analytics/next';
import './globals.css';

import { SITE_URL } from './site-config';

const googleVerification =
  process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ??
  '93rgvPOVa9HXsbKBNZe4eGSfqnRRtXQJ-ODONtnlv1U';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Abhishek Majumdar | Startups, Products and Writing',
    template: '%s | Abhishek Majumdar',
  },
  description:
    'Abhishek Majumdar tests startup ideas, builds products including HomePlate and Twenty, and writes about startups, technology and markets.',
  alternates: {
    canonical: '/',
  },
  authors: [{ name: 'Abhishek Majumdar', url: SITE_URL }],
  creator: 'Abhishek Majumdar',
  keywords: [
    'Abhishek Majumdar',
    'startups',
    'product building',
    'HomePlate',
    'Twenty',
    'startup writing',
  ],
  openGraph: {
    title: 'Abhishek Majumdar | Startups, Products and Writing',
    description:
      'Testing startup ideas, building products, and writing about startups, technology and markets.',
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
    description:
      'Testing startup ideas, building products, and writing about startups, technology and markets.',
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
