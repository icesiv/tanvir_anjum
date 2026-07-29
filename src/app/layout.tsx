import type { Metadata, Viewport } from 'next';
import { Fraunces, Manrope } from 'next/font/google';
import './globals.css';

const fraunces = Fraunces({
  subsets: ['latin'],
  variable: '--font-fraunces',
  display: 'swap',
});

const manrope = Manrope({
  subsets: ['latin'],
  variable: '--font-manrope',
  display: 'swap',
});

export const viewport: Viewport = {
  themeColor: '#0c0b09',
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL('https://tanviranjum.com'),
  title: {
    default: 'Tanvir Anjum — Leadership, Growth & Strategic Insight',
    template: '%s | Tanvir Anjum',
  },
  description:
    'Senior Executive Director at Walton Hi-Tech Industries PLC. Sharing practical insights on strategic leadership, business scaling (100 Cr to 600 Cr BDT), EHS frameworks, and personal growth.',
  keywords: [
    'Tanvir Anjum',
    'Senior Executive Director',
    'Walton Hi-Tech Industries PLC',
    'Strategic Leadership',
    'Business Scaling',
    'EHS Management',
    'Maritime Engineering',
    'Sembcorp Marine',
    'Anglia Ruskin University MBA',
    'Corporate Strategy',
    'Thought Leadership Bangladesh',
    'Management Trainee Officer Program',
    'Better Bangladesh Tomorrow UN SDG',
  ],
  authors: [{ name: 'Tanvir Anjum', url: 'https://tanviranjum.com' }],
  creator: 'Tanvir Anjum',
  publisher: 'Tanvir Anjum',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    title: 'Tanvir Anjum — Leadership, Growth & Strategic Insight',
    description:
      'Senior Executive Director at Walton Hi-Tech Industries PLC. 13+ years of executive leadership across Bangladesh, Singapore, and the United Kingdom.',
    url: 'https://tanviranjum.com',
    siteName: 'Tanvir Anjum',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Tanvir Anjum — Leadership, Growth & Strategic Insight',
    description:
      'Senior Executive Director at Walton Hi-Tech Industries PLC. Practical insights on strategic leadership, business scaling, and lifelong learning.',
    creator: '@tanviranjum',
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
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${fraunces.variable} ${manrope.variable}`}>
      <head>
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css"
          integrity="sha512-iecdLmaskl7CVkqkXNQ/ZH/XLlvWZOJyj7Yy7tcenmpD1ypASozpmT/E0iPtmFIB46ZmdtAc9eNBvH0H/ZpiBw=="
          crossOrigin="anonymous"
          referrerPolicy="no-referrer"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
