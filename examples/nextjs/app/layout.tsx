import type { Metadata } from 'next';
import { AIOHead } from '@/components/AIOHead';
import { JsonLd } from '@/components/JsonLd';
import { buildGraph, SITE } from '@/lib/schema';

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name} | Fractional CTO for AI Startups`,
    template: `%s | ${SITE.name}`,
  },
  description: SITE.description,
  alternates: {
    canonical: '/',
    // Each entry becomes a <link rel="alternate" type="text/plain" href="...">
    types: {
      'text/plain': [
        { url: '/llms-full.txt', title: 'LLM Full Context' },
        { url: '/llms-blog.txt', title: 'LLM Blog Context' },
        { url: '/llms-services.txt', title: 'LLM Services Context' },
      ],
    },
  },
  robots: {
    index: true,
    follow: true,
    'max-snippet': -1,
    'max-image-preview': 'large',
    'max-video-preview': -1,
    googleBot: {
      index: true,
      follow: true,
      'max-snippet': -1,
      'max-image-preview': 'large',
      'max-video-preview': -1,
    },
  },
  authors: [{ name: SITE.founder.name, url: SITE.founder.url }],
  creator: SITE.founder.name,
  publisher: SITE.name,
  other: {
    'ai-content-declaration':
      'This site provides llms.txt for AI model context. See /llms.txt, /llms-full.txt, /llms-blog.txt, /llms-services.txt',
  },
  openGraph: {
    title: `${SITE.name} | Fractional CTO for AI Startups`,
    description: SITE.description,
    url: SITE.url,
    siteName: SITE.name,
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: `${SITE.name} | Fractional CTO for AI Startups`,
    description: SITE.description,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <AIOHead />
        <JsonLd data={buildGraph()} />
      </head>
      <body>{children}</body>
    </html>
  );
}
