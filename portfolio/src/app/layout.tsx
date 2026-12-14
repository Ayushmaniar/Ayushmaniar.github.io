import { Newsreader } from 'next/font/google';
import type { Metadata } from 'next';
import './globals.css';

const serif = Newsreader({ subsets: ['latin'], style: ['normal', 'italic'], display: 'swap' });

const description = 'Ayush Maniar works on AI agents, multi-agent reasoning, and tools that let models do useful things on a computer.';

export const metadata: Metadata = {
  title: 'Ayush Maniar',
  description,
  authors: [{ name: 'Ayush Maniar' }],
  metadataBase: new URL('https://ayushmaniar.github.io'),
  alternates: { canonical: '/' },
  openGraph: {
    title: 'Ayush Maniar',
    description,
    url: 'https://ayushmaniar.github.io',
    siteName: 'Ayush Maniar',
    type: 'website',
  },
  twitter: {
    card: 'summary',
    title: 'Ayush Maniar',
    description,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={serif.className}>{children}</body>
    </html>
  );
}
