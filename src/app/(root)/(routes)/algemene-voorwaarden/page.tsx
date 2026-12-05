import { Hero } from '@/components/hero';
import { PhoneNumberSection } from '@/components/phoneNumberSection';
import { pageMetadata } from '@/lib/seo';
// import { Hero } from '../_components/hero';
import { TermsConditionPageQuestion } from './_components/question';
import { TermsConditions } from './_components/termsConditions';

export const metadata = pageMetadata(
  'Algemene voorwaarden',
  'Lees de algemene voorwaarden van GreenTeam voor onze diensten op het gebied van vloeren, trappen, stofferen en aanverwante werkzaamheden.',
  '/algemene-voorwaarden'
);

export default function AlgemeneVoorwaarden() {
  return (
    <div className="flex flex-col  relative z-0 items-center w-full">
      <Hero />
      <TermsConditions />
      <PhoneNumberSection />
      <TermsConditionPageQuestion />
    </div>
  );
}
