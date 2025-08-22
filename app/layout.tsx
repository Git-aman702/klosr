// app/layout.tsx
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'KLOSR - Modern Relationship Contracts for Gen Z',
  description: 'Define your boundaries, protect your heart, live authentically. Modern relationship contracts for the digital generation.',
  keywords: ['relationship', 'contracts', 'gen z', 'dating', 'boundaries', 'modern love'],
  authors: [{ name: 'KLOSR Team' }],
  creator: 'KLOSR',
  publisher: 'KLOSR',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://klosr.app'),
  openGraph: {
    title: 'KLOSR - Modern Relationship Contracts',
    description: 'Define your boundaries, protect your heart, live authentically.',
    url: 'https://klosr.app',
    siteName: 'KLOSR',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'KLOSR - Modern Relationship Contracts',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'KLOSR - Modern Relationship Contracts',
    description: 'Define your boundaries, protect your heart, live authentically.',
    images: ['/og-image.jpg'],
    creator: '@klosrapp',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        {children}
      </body>
    </html>
  );
}