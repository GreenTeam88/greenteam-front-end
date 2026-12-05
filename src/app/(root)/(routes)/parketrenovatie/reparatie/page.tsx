import { CardsSection } from '@/components/cardsSection';
import { FAQSection, FAQType } from '@/components/FAQSection';
import { Hero } from '@/components/hero';
import { RatingSection } from '@/components/ratingSection';
import { BodyText } from '@/components/theme/typography';
import { pageMetadata } from '@/lib/seo';
import { SecondSection } from '../_components/secondSection';
import { ParketrenovatieStoreSection } from '../_components/store';
import { WhatWaitingForCard } from '../_components/whatWaitingForSection';
import { ParketrenovatieWhyGreenTeam } from '../_components/whyGreenTeam';
import { QuestionSection } from '../../../../../components/question';
import { InfoCardProps } from '../../diensten/_components/cards';

export const metadata = pageMetadata(
  'Parket repareren',
  'Beschadigde planken, kieren of losliggend parket? GreenTeam repareert uw houten vloer met hetzelfde hout, zodat de vloer weer één geheel is.',
  '/parketrenovatie/reparatie'
);

const thirdSectionCards: InfoCardProps[] = [
  {
    title: 'Repareren',
    imgSrc: '/Parketrenovatie/reparatie-2.webp',
    paragraphs: [
      <>
        Niet de hele vloer vervangen! Wij kunnen het parket leveren dat al in uw huis ligt om zo de reparatie uit te
        voeren met hetzelfde hout en er weer een geheel van te maken. zelf parket, laminaat, pvc leveren. We kunnen
        hetzelfde leveren als wat er ligt.
      </>,
      <>
        <BodyText className="text-secondaryDefault font-bold">
          Ligt uw vloer er al 10 tot 20 jaar dan is het de hoogste tijd om daar wat aan te doen!
        </BodyText>
      </>,
    ],
  },
];

const FAQs: FAQType[] = [
  {
    question: 'Wat zijn de meest voorkomende problemen die gerepareerd moeten worden?',

    answer:
      'Veelvoorkomende problemen zijn krassen, deuken, verkleuring en losse planken die kunnen optreden door slijtage of waterschade.',
  },
  {
    question: 'Kan ik zelf mijn houten vloer repareren?',
    answer:
      'Kleine beschadigingen kunnen vaak zelf worden hersteld met de juiste materialen en technieken, maar voor grotere of complexere reparaties is het aan te raden een professional in te schakelen.',
  },
  {
    question: 'Hoe lang duurt het om een houten vloer te repareren?',
    answer:
      'De tijdsduur hangt af van de aard en omvang van de schade; eenvoudige reparaties kunnen enkele uren duren, terwijl ingrijpende herstelwerkzaamheden enkele dagen in beslag kunnen nemen.',
  },
  {
    question: 'Wat zijn de voordelen van schuren en polijsten bij parketrenovatie?',
    answer:
      'Schuren verwijdert oneffenheden en beschadigde lagen, terwijl polijsten een glad en glanzend oppervlak oplevert, wat de duurzaamheid en uitstraling van het gerenoveerde parket verbetert',
  },
  {
    question: 'Wat zijn de voordelen van schuren en polijsten bij parketrenovatie?',
    answer:
      'Schuren verwijdert oneffenheden en beschadigde lagen, terwijl polijsten een glad en glanzend oppervlak oplevert, wat de duurzaamheid en uitstraling van het gerenoveerde parket verbetert',
  },
  {
    question: 'Wat zijn de voordelen van schuren en polijsten bij parketrenovatie?',
    answer:
      'Schuren verwijdert oneffenheden en beschadigde lagen, terwijl polijsten een glad en glanzend oppervlak oplevert, wat de duurzaamheid en uitstraling van het gerenoveerde parket verbetert',
  },
];

const whatWaitingForConfig: InfoCardProps = {
  title: 'Waar wacht u nog op!',
  paragraphs: [
    <BodyText key="1">
      Als dit is wat u wilt, waar wacht u dan op. Bereken via de knop hieronder wat het kost en neem contact met ons op
      voor een afspraak. Als u de specialist langs laat komen gaan we bespreken wat voor soort hout u heeft, wat de
      mogelijkheden zijn, ons advies en we komen met de kleurstalen zodat u zeker weten de juiste beslissing maakt.
    </BodyText>,
    <BodyText key="2">
      Deze afspraak kost eenmalig 50,- euro en deze wordt in mindering gebracht wanneer u de klus aan ons uitbesteed. In
      heel veel gevallen is deze afspraak niet nodig, en is advies via mailcontact met foto’s voldoende.
    </BodyText>,
  ],
  imgSrc: '/Parketrenovatie/reparatie-9.webp',
  buttonText: 'Offerte aanvragen',
  buttonLink: '/offerte',
};

export default function ParketrenovatieReparatiePage() {
  return (
    <div className="flex flex-col  relative z-0 items-center w-full">
      <Hero imgSrc="/Parketrenovatie/reparatie-hero.webp" />{' '}
      <SecondSection sectionName="Parket Renovatie" image="/Parketrenovatie/reparatie-1.webp" pageName="Reparatie" />
      <CardsSection
        description="Stapsgewijs naar een perfect resultaat"
        btnText="Bereken uw vloer"
        btnLink="/offerte"
        bottomText="Help, mijn oude vloer is aan vervanging toe!"
        title="Hoe gaat reparatie in zijn werk?"
        cards={thirdSectionCards}
      />
      <ParketrenovatieWhyGreenTeam />
      <ParketrenovatieStoreSection
        firstImg={'/Parketrenovatie/reparatie-4.png'}
        firstImgTopText="Reparatie"
        firstImgBottomText="Archipel, Lelystad"
        secondImg="/Parketrenovatie/reparatie-5.webp"
        secondImgTopText="Reparatie"
        secondImgBottomText="Pelikaanstraat, Assen"
        thirdImg="/Parketrenovatie/reparatie-6.webp"
        thirdImgBottomText="Koepoortstraat, Middelburg"
        thirdImgTopText="Reparatie"
        fourthImg="/Parketrenovatie/reparatie-7.webp"
        fourthImgTopText="Reparatie"
        fourthImgBottomText="Graafseweg, Den Bosch"
        fifthImg="/Parketrenovatie/reparatie-8.png"
        fifthImgBottomText="IJburglaan, Amsterdam"
        fifthImgTopText="Reparatie"
      />
      <WhatWaitingForCard {...whatWaitingForConfig} className="lg:py-28" />
      <FAQSection FAQs={FAQs} />
      <QuestionSection />
      <RatingSection />
    </div>
  );
}
