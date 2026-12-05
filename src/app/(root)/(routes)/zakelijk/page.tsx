import { Hero } from '@/components/hero';
import { PhoneNumberSection } from '@/components/phoneNumberSection';
import { pageMetadata } from '@/lib/seo';
import { ZakelijkCardsSection } from './_components/cardsSection';
import { CollaberationsSection } from './_components/collaborations';
import { CoreValues } from './_components/coreValues';
import { CrauselSection } from './_components/crausel';
import { FloorsOrStairs } from './_components/floorsOrStairs';
import { GreenSection } from './_components/greenSection';
import { GreenTeamDescription } from './_components/greenTeamDescription';
import { PartnerShipSection } from './_components/partnerShip';

export const metadata = pageMetadata(
  'Zakelijke vloeren en trappen',
  'GreenTeam renoveert en legt vloeren en trappen voor bedrijven, scholen, kerken, verenigingen en bibliotheken. Vraag een offerte aan.',
  '/zakelijk'
);

function ZakelijkPage() {
  return (
    <div className="flex w-full bg-bgColor items-center flex-col">
      <Hero />
      <FloorsOrStairs />
      <ZakelijkCardsSection />
      <GreenTeamDescription />
      <CrauselSection />
      <CollaberationsSection />
      <GreenSection />
      <CoreValues />
      <PartnerShipSection />
      <PhoneNumberSection />
    </div>
  );
}

export default ZakelijkPage;
