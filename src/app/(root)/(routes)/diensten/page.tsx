import React from 'react';

import { Hero } from '@/components/hero';
import { PhoneNumberSection } from '@/components/phoneNumberSection';
import { QuestionSection } from '@/components/question';
import { pageMetadata } from '@/lib/seo';
// import { Hero } from '../_components/hero';
import { DienstenFAQSection } from './_components/faq';
import { OverigeDiensten } from './_components/Overige diensten';
import { ParaqueteRenovation } from './_components/parqueteRenovation';
import { DienstenSecondSection } from './_components/secondSection';
import { Stoffren } from './_components/stoffren';
import { Traprenovatie } from './_components/Traprenovatie';
import { Vloerenleggen } from './_components/Vloerenleggen';

export const metadata = pageMetadata(
  'Onze diensten',
  'Bekijk alle diensten van GreenTeam: parketrenovatie, traprenovatie, vloeren leggen, stofferen, tegelen, vloerverwarming en meer.',
  '/diensten'
);

function DienstenPage() {
  return (
    <div className="flex w-full bg-bgColor items-center flex-col">
      <Hero />
      <DienstenSecondSection />
      <ParaqueteRenovation />
      <Traprenovatie />
      <Vloerenleggen />
      <Stoffren />
      <OverigeDiensten />
      <DienstenFAQSection />
      <QuestionSection />
      <PhoneNumberSection />
    </div>
  );
}

export default DienstenPage;
