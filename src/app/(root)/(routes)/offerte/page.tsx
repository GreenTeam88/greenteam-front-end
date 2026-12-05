import { pageMetadata } from '@/lib/seo';
import { PageHeroSection } from './_components/hero';

export const metadata = pageMetadata(
  'Offerte aanvragen',
  'Vraag vrijblijvend een offerte aan bij GreenTeam voor uw vloer, trap of stoffeerwerk. Snel duidelijkheid over de prijs.',
  '/offerte'
);

export default function OffertePage() {
  return (
    <div className="flex flex-col  relative z-0 items-center w-full">
      <PageHeroSection />
    </div>
  );
}
