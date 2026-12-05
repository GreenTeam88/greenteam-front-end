import { InfoCardProps } from '@/components/cards';
import { CardsSection } from '@/components/cardsSection';
import { FAQSection, FAQType } from '@/components/FAQSection';
import { Hero } from '@/components/hero';
import { ListCard } from '@/components/listCard';
import { QuestionSection } from '@/components/question';
import { RatingSection } from '@/components/ratingSection';
import { StoreSection } from '@/components/storeSection';
import { BodyText } from '@/components/theme/typography';
import { WhatWaitingForCard } from '@/components/whatWaitingForCard';
import { pageMetadata } from '@/lib/seo';
import { TraprenovatieWhyGreenTeam } from '../../_components/whyGreenTeam';

export const metadata = pageMetadata(
  'Beton ciré Glamour stuc voor uw trap',
  'Beton ciré Glamour stuc geeft uw trap een luxe, glanzende afwerking. Naadloos en stijlvol, vakkundig aangebracht door GreenTeam.',
  '/traprenovatie/beton-cire/glamour-stuc'
);

const thirdSectionCards: InfoCardProps[] = [
  {
    title: 'Wat is Beton Ciré?',
    imgSrc: '/traprenovatie/glamour-stuc/glamour-stuc-2.webp',
    paragraphs: [
      <div key="1">
        Beton Ciré is een veelzijdige, decoratieve en waterdichte afwerking die perfect is voor vloeren, wanden,
        badkamers, keukens, keukenbladen en meubels. Dit sterke materiaal, bestaande uit een mengsel van cement, hars en
        kleurstoffen, wordt ambachtelijk met de hand aangebracht, waardoor een gladde, naadloze laag met een unieke
        betonlook ontstaat. Dankzij de duurzame en volledig waterdichte eigenschappen is het ideaal voor badkamers en
        keukens, zonder de zorgen van vieze of verkleurde voegen. Beton Ciré is verkrijgbaar in een breed scala aan
        kleuren en combineert een moderne, stoere uitstraling met een strakke, luxueuze afwerking die elke ruimte naar
        een hoger niveau tilt.
      </div>,
      <div key="5">
        <BodyText className="text-secondaryDefault font-bold">
          Ligt uw trap er al 10 tot 20 jaar, dan is het tijd om deze een verfijnde en luxueuze upgrade te geven met een
          stijlvolle Beton Ciré Glamour Stuc afwerking!
        </BodyText>
      </div>,
    ],
  },
  {
    title: 'Glamour Stuc - luxe, elegantie en duurzaamheid',
    imgSrc: '/traprenovatie/glamour-stuc/glamour-stuc-3.webp',
    paragraphs: [
      <div key="1">
        Wilt u een interieur met een moderne, verfijnde uitstraling? Beton Ciré Glamour Stuc combineert de stoere look
        van beton met een subtiele, glanzende touch. Dit hoogwaardige materiaal is de perfecte keuze voor een chique,
        tijdloos design en biedt:
      </div>,
      <ul key="3" className="flex flex-col py-3 list-disc gap-4 list-inside">
        <li>Naadloze luxe: Een strakke, glanzende afwerking die perfect past in elke ruimte. </li>
        <li>
          Waterdicht en slijtvast: Ideaal voor badkamers, keukens en woonkamers waar stijl en functionaliteit
          samenkomen. {' '}
        </li>
        <li>Moderne elegante: Creëer een verfijnde sfeer met een vleugje glamour.  </li>
        <li>Veelzijdig toepasbaar: Geschikt voor vloeren, wanden en meubels in elke stijl. </li>
      </ul>,
      <div key="4">
        Transformeer uw interieur met Beton Ciré Glamour Stuc en geniet van een stijlvolle en duurzame afwerking die uw
        woning een verfijnde uitstraling geeft!
      </div>,
      <div key="5">
        <BodyText className="text-secondaryDefault font-bold">
          Ligt uw trap er al 10 tot 20 jaar, dan is het tijd om deze een verfijnde en luxueuze upgrade te geven met een
          stijlvolle Beton Ciré Glamour Stuc afwerking!{' '}
        </BodyText>
      </div>,
    ],
  },
];

const FAQs: FAQType[] = [
  {
    question: 'Wat is beton ciré glamour stuc?',
    answer:
      'Beton ciré glamour stuc is een luxe, decoratieve afwerking die een strakke en moderne uitstraling biedt, vaak met een glanzende of metallic finish.',
  },
  {
    question: 'Hoe onderhoud ik beton ciré glamour stuc?',
    answer:
      'Het is belangrijk om het regelmatig schoon te maken met een zachte doek en milde reinigingsmiddelen om de glans en uitstraling te behouden.',
  },
  {
    question: 'Is beton ciré glamour stuc geschikt voor vochtige ruimtes?',
    answer:
      'Ja, het is waterafstotend en kan goed worden gebruikt in vochtige ruimtes zoals badkamers, mits goed aangebracht.',
  },
  {
    question: 'Kunnen jullie eerst langskomen?',
    answer:
      'In bepaalde gevallen komen we graag eerst bij u langs. Bijvoorbeeld wanneer u een tapijt voor uw trap wilt uitkiezen, of wanneer we stalen moeten laten zien en de ruimte moeten opmeten, is een bezoek ter plaatse noodzakelijk.',
  },
  {
    question: 'Hoe kan ik bij jullie betalen?',
    answer:
      'Er zijn verschillende betaalmogelijkheden beschikbaar. Na afronding van de werkzaamheden ontvangt u altijd een factuur met de gebruikelijke online betaalopties. Daarnaast kunt u ook eenvoudig een bankoverschrijving doen of, indien gewenst, contant betalen. Op dit moment is het helaas nog niet mogelijk om op locatie te pinnen, maar we streven ernaar dit in de nabije toekomst aan te bieden.',
  },
  {
    question: 'Welke voorbereidingen moet ik treffen?',
    answer:
      'Voor aanvang van de werkzaamheden vragen wij u altijd de te behandelen oppervlakken leeg en schoon te maken, zodat onze specialisten direct aan de slag kunnen. Bij een parketrenovatie betekent dit dat de gehele vloer vrij moet zijn. Het is ook belangrijk dat de ruimte goed toegankelijk is, omdat we vaak werken met zware professionele machines die naar de werkplek gebracht moeten worden.',
  },
];

const whatWaitingForConfig: InfoCardProps = {
  title: 'Waar wacht u nog op!',
  paragraphs: [
    <BodyText key="1">
      Droomt u al langere tijd van een perfecte afwerking met Beton Ciré Glamour Stuc? Bereken via de knop hieronder wat
      het kost en neem contact met ons op voor een afspraak. Als u de specialist langs laat komen gaan we bespreken wat
      voor soort hout u heeft, wat de mogelijkheden zijn, ons advies en we komen met de kleurstalen zodat u zeker weet
      dat u de juiste beslissing maakt. Deze afspraak kost eenmalig 50,- euro en deze wordt in mindering gebracht
      wanneer u de klus aan ons uitbesteed. In heel veel gevallen is deze afspraak niet nodig en is advies via mail
      contact met foto’s voldoende.
    </BodyText>,
  ],
  imgSrc: '/traprenovatie/glamour-stuc/glamour-stuc-9.webp',
  buttonText: 'Offerte aanvragen',
  buttonLink: '/offerte',
};

export default function TraprenovatieBetonCireGlamourStucPage() {
  return (
    <div className="flex flex-col   relative z-0 items-center w-full">
      <Hero imgSrc="/traprenovatie/glamour-stuc/hero.webp" />
      <ListCard
        sectionName="Traprenovaties"
        pageName="Glamour stuc"
        listTitle="Herkenbaar?"
        listItems={[
          'Slijtage van intensief gebruik',
          'Extreem veel krasjes ',
          'Vieze vlekken in de vloer',
          'Verouderde uitstraling',
        ]}
        btnLink="/offerte"
        btnText="Offerte aanvragen"
        imgSrc="/traprenovatie/glamour-stuc/glamour-stuc-1.webp"
        orangeText="Geen zorgen, wij hebben een moderne oplossing!"
      />
      <CardsSection
        bottomText="Help, mijn oude trap is aan vervanging toe!"
        title="Hoe gaat het in zijn werk?"
        description="Stapsgewijs naar een perfect resultaat"
        cards={thirdSectionCards}
        btnText="Bereken uw trap"
      />
      <TraprenovatieWhyGreenTeam />
      <StoreSection
        title="Wat hebben wij voor u in petto?"
        description="Bekijk de resultaten van onze traprenovaties en ontdek hoe we versleten of verouderde trappen transformeren tot stijlvolle en moderne eyecatchers. Vele tevreden klanten gingen u voor, dus uw trap kan de volgende zijn!"
        btnText="Bereken uw trap"
        firstImg={'/traprenovatie/glamour-stuc/glamour-stuc-4.png'}
        secondImg="/traprenovatie/glamour-stuc/glamour-stuc-5.png"
        thirdImg="/traprenovatie/glamour-stuc/glamour-stuc-6.webp"
        fourthImg="/traprenovatie/glamour-stuc/glamour-stuc-7.webp"
        fifthImg="/traprenovatie/glamour-stuc/glamour-stuc-8.webp"
        firstImgTopText="Venetiaans"
        firstImgBottomText="Brink, Deventer"
        secondImgTopText="Metal stuk"
        secondImgBottomText="Grote Noord, Hoorn"
        thirdImgTopText="Croco"
        thirdImgBottomText="Breestraat, Leiden"
        fourthImgTopText="Venetiaans"
        fourthImgBottomText="Laat, Alkmaar"
        fifthImgTopText=""
        fifthImgBottomText="Parade, Venlo"
      />
      <WhatWaitingForCard
        orangeText=" Ik wil dat de trappenspecialist langskomt!"
        {...whatWaitingForConfig}
        className="lg:py-28"
      />
      <FAQSection FAQs={FAQs} />
      <QuestionSection />
      <RatingSection />
    </div>
  );
}
