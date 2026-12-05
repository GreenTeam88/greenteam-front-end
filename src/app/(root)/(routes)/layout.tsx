import { Metadata } from 'next';

import { Header } from '@/components/layout/header/header';

export const metadata: Metadata = {
  title: {
    default: 'GreenTeam - Duurzame Vloeren en Trappen',
    template: '%s | GreenTeam',
  },
  description:
    'GreenTeam renoveert en legt vloeren en trappen: parketrenovatie, traprenovatie, vloeren leggen en stofferen. Duurzaam vakmanschap met een scherpe prijs.',
  openGraph: {
    title: 'GreenTeam - Duurzame Vloeren en Trappen',
    description:
      'GreenTeam renoveert en legt vloeren en trappen: parketrenovatie, traprenovatie, vloeren leggen en stofferen. Duurzaam vakmanschap met een scherpe prijs.',
    url: 'https://www.greenteam.nl',
    siteName: 'GreenTeam',
    locale: 'nl_NL',
    type: 'website',
    images: 'https://www.greenteam.nl/og-image.jpg',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header />
      {children}
    </>
  );
}
