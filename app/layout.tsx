import type { Metadata } from 'next';
import { Analytics } from '@vercel/analytics/next';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL(
    'https://abhishek-majumdar-portfolio.amaju2005.chatgpt.site',
  ),
  title: 'Abhishek Majumdar | Building, Researching & Writing',
  description:
    'Abhishek Majumdar tests ideas, studies how businesses earn belief, and writes down what he learns.',
  openGraph: {
    title: 'Abhishek Majumdar | Building, Researching & Writing',
    description:
      'Testing ideas, studying how businesses earn belief, and writing down what I learn.',
    type: 'website',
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
    title: 'Abhishek Majumdar | Building, Researching & Writing',
    description:
      'Testing ideas, studying how businesses earn belief, and writing down what I learn.',
    images: ['/og.png'],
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
