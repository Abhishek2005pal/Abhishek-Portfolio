import type { Metadata, Viewport } from 'next';
import { ThemeProvider } from '../components/providers/ThemeProvider';
import '../styles/globals.css';

export const metadata: Metadata = {
  title: 'Your Name - Full Stack Developer',
  description: 'Portfolio of a full-stack developer specializing in React, Next.js, and modern web technologies',
  keywords: 'developer, full-stack, web development, react, next.js, portfolio',
  authors: [{ name: 'Your Name' }],
  openGraph: {
    title: 'Your Name - Full Stack Developer',
    description: 'Portfolio of a full-stack developer specializing in React, Next.js, and modern web technologies',
    type: 'website',
    siteName: 'Your Name',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Your Name - Full Stack Developer',
    description: 'Portfolio of a full-stack developer specializing in React, Next.js, and modern web technologies',
  },
  icons: {
    icon: '/favicon.ico',
    apple: '/apple-touch-icon.png',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#3b82f6',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body suppressHydrationWarning>
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}