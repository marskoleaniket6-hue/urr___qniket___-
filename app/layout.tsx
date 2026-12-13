import type { Metadata } from 'next';
import { Outfit, Plus_Jakarta_Sans, JetBrains_Mono } from 'next/font/google';
import './globals.css';

const outfit = Outfit({
  subsets: ['latin'],
  weight: ['500', '600', '700', '800'],
  variable: '--font-outfit',
  display: 'swap',
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-jakarta',
  display: 'swap',
});

const jetbrains = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-jetbrains',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'ANIKET-SELER — Official Colour Trading Software Store',
  description:
    'Trusted colour trading prediction panels with real profit tracking, instant UPI QR checkout, and lifetime HTML order vault.',
  openGraph: {
    title: 'ANIKET-SELER — Official Colour Trading Software Store',
    description:
      'Trusted colour trading prediction panels with real profit tracking, instant UPI QR checkout, and lifetime HTML order vault.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ANIKET-SELER — Official Colour Trading Software Store',
    description:
      'Trusted colour trading prediction panels with real profit tracking, instant UPI QR checkout, and lifetime HTML order vault.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${outfit.variable} ${jakarta.variable} ${jetbrains.variable}`}>
      <body suppressHydrationWarning className="min-h-screen bg-white text-slate-900">
        {children}
      </body>
    </html>
  );
}
