import type { Metadata } from 'next';
import './globals.css';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { MatrixRain } from '@/components/effects/MatrixRain';
import { Scanlines } from '@/components/effects/Scanlines';

export const metadata: Metadata = {
  title: 'Pratima Sapkota | Full-Stack AI Engineer',
  description: 'Full-Stack AI Engineer who ships Python, TypeScript and React products from schema to production, most recently MCP servers and RAG pipelines that let AI agents run business workflows.',
  keywords: ['full-stack AI engineer', 'software engineer', 'MCP', 'RAG', 'Python', 'TypeScript', 'React', 'Next.js', 'CTF'],
  authors: [{ name: 'Pratima Sapkota' }],
  openGraph: {
    title: 'Pratima Sapkota | Full-Stack AI Engineer',
    description: 'Full-Stack AI Engineer building MCP servers and RAG pipelines',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Pratima Sapkota | Full-Stack AI Engineer',
    description: 'Full-Stack AI Engineer building MCP servers and RAG pipelines',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-terminal-bg text-text-primary font-mono antialiased">
        <MatrixRain />
        <Scanlines />
        <div className="relative z-10 flex flex-col min-h-screen">
          <Header />
          <main className="flex-1 container mx-auto px-4 py-8">
            {children}
          </main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
