import { Hero } from '@/components/hero';
import { PhoneNumberSection } from '@/components/phoneNumberSection';
import { pageMetadata } from '@/lib/seo';
import { TermsConditionPageQuestion } from '../algemene-voorwaarden/_components/question';
import { PrivacyPolicyText } from './_component/privacyPolicyText';

export const metadata = pageMetadata(
  'Privacyverklaring',
  'Lees hoe GreenTeam omgaat met uw persoonsgegevens, hoe we deze beveiligen en hoe u uw gegevens kunt inzien, aanpassen of laten verwijderen.',
  '/privacy-policy'
);

export default function Home() {
  return (
    <div className="flex flex-col  relative z-0 items-center w-full">
      <Hero />
      <PrivacyPolicyText />
      <PhoneNumberSection />
      <TermsConditionPageQuestion />
    </div>
  );
}
