import type { Metadata } from 'next';
import LanguageSwitcher from '@/components/layout/LanguageSwitcher';
import RouteTransitionLoader from '@/components/layout/RouteTransitionLoader';
import './globals.css';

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
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-white text-[#0E2A23]">
        {children}
        <LanguageSwitcher />
        <RouteTransitionLoader />
      </body>
    </html>
  );
}
