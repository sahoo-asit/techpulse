import type { ReactNode } from 'react';
import type { Metadata } from 'next';
import { Inter, Space_Grotesk, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import Script from 'next/script';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains-mono',
});

export const metadata: Metadata = {
  title: 'TechPulse - AI Systems, Testing, RAG, and Developer Reality',
  description: 'Long-form editorial coverage on agentic AI systems, LLM evaluation, GenAI-powered QA, RAG, coding assistants, edge AI, and what actually breaks in production.',
  keywords: ['AI agents', 'LLM evaluation', 'GenAI QA', 'RAG', 'AI coding assistants', 'edge AI', 'multimodal AI', 'AI in production'],
  authors: [{ name: 'TechPulse Team' }],
  openGraph: {
    title: 'TechPulse - AI Systems, Testing, RAG, and Developer Reality',
    description: 'Long-form editorial coverage on agentic AI systems, LLM evaluation, GenAI-powered QA, RAG, coding assistants, edge AI, and what actually breaks in production.',
    url: 'https://techpulse.com',
    siteName: 'TechPulse',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'TechPulse - AI Systems, Testing, RAG, and Developer Reality',
    description: 'Long-form editorial coverage on agentic AI systems, LLM evaluation, GenAI-powered QA, RAG, coding assistants, edge AI, and what actually breaks in production.',
  },
};

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <head>
        {/* Prebid.js - Header Bidding */}
        <Script
          src="https://cdn.jsdelivr.net/npm/prebid.js@latest/dist/not-for-prod/prebid.js"
          strategy="beforeInteractive"
        />
        {/* Google Publisher Tag */}
        <Script
          src="https://securepubads.g.doubleclick.net/tag/js/gpt.js"
          strategy="beforeInteractive"
        />
        {/* Initialize Prebid */}
        <Script id="prebid-init" strategy="afterInteractive">
          {`
            var pbjs = pbjs || {};
            pbjs.que = pbjs.que || [];
            
            var googletag = googletag || {};
            googletag.cmd = googletag.cmd || [];
            
            // Prebid configuration will be loaded from prebid.ts
          `}
        </Script>
      </head>
      <body className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} font-sans antialiased`}>
        <div className="relative min-h-screen flex flex-col">
          <Header />
          <main className="flex-1 pt-20">
            {children}
          </main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
