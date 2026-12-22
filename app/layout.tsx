import type { Metadata } from 'next';
import { Cormorant_Garamond, Plus_Jakarta_Sans } from 'next/font/google';
import LanguageSwitcher from '@/components/layout/LanguageSwitcher';
import FloatingWhatsApp from '@/components/layout/FloatingWhatsApp';
import RouteTransitionLoader from '@/components/layout/RouteTransitionLoader';
import './globals.css';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-jakarta',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'Leisure In Lanka Tours | Private Sri Lanka Tours & Packages',
    template: '%s | Leisure In Lanka Tours',
  },
  description:
    'Private Sri Lanka round tours, wildlife safaris, hill-country escapes, and tailor-made island journeys with local driver-guides.',
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${jakarta.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col bg-[#FCFBF8] text-[#0B221C]">
        {children}
        <FloatingWhatsApp />
        <LanguageSwitcher />
        <RouteTransitionLoader />
      </body>
    </html>
  );
}
