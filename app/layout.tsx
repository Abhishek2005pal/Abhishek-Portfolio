import type { Metadata, Viewport } from 'next';
import { ThemeProvider } from '../components/providers/ThemeProvider';
import '../styles/globals.css';

export const metadata: Metadata = {
  title: 'Abhishek Pal | Software Developer',
  description: 'Portfolio of Abhishek Pal, a Computer Science graduate from IIIT Kalyani building full-stack web applications.',
  keywords: ['Abhishek Pal', 'full-stack developer', 'React', 'Next.js', 'web development', 'portfolio'],
  authors: [{ name: 'Abhishek Pal' }],
  openGraph: {
    title: 'Abhishek Pal | Software Developer',
    description: 'Computer Science graduate from IIIT Kalyani building full-stack web applications.',
    type: 'website',
    siteName: 'Abhishek Pal Portfolio',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Abhishek Pal | Software Developer',
    description: 'Computer Science graduate from IIIT Kalyani building full-stack web applications.',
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