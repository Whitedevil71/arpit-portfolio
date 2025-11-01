import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Arpit Sharma | MERN Developer & AI Enthusiast',
  description:
    'Arpit Sharma - B.Tech CSE Student | MERN Stack Developer | AI & Computer Vision Enthusiast at IIEST Shibpur',
  metadataBase: new URL('https://example.com'),
  applicationName: 'Arpit Portfolio',
  keywords: [
    'Arpit Sharma',
    'MERN Stack Developer',
    'React',
    'Node.js',
    'TypeScript',
    'Next.js',
    'Tailwind',
    'AI',
    'Computer Vision',
    'IIEST Shibpur'
  ],
  authors: [{ name: 'Arpit Sharma', url: 'https://example.com' }],
  openGraph: {
    title: 'Arpit Sharma | MERN Developer & AI Enthusiast',
    description:
      'Portfolio of Arpit Sharma, MERN Stack Developer and AI/Computer Vision enthusiast. Explore projects, skills, and experience.',
    url: 'https://example.com',
    siteName: 'Arpit Portfolio',
    images: [
      {
        url: '/og.png',
        width: 1200,
        height: 630,
        alt: 'Arpit Sharma - Portfolio'
      }
    ],
    locale: 'en_US',
    type: 'website'
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Arpit Sharma | MERN Developer & AI Enthusiast',
    description:
      'MERN Stack Developer and AI/Computer Vision enthusiast. Explore projects, skills, and experience.',
    images: ['/og.png'],
    creator: '@arpitsharma71'
  },
  robots: {
    index: true,
    follow: true
  },
  alternates: {
    canonical: '/',
  },
  verification: {
    // Fill if you set up these services
    google: '',
    yandex: '',
    other: {
      me: ['mailto:arpitsharma2511@gmail.com']
    }
  },
};

export const viewport = {
  themeColor: '#0a0b1e',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} cosmic-bg min-h-screen`}>
        {children}
      </body>
    </html>
  );
}