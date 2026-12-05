import { Hero } from '@/components/hero';
import { RatingSection } from '@/components/ratingSection';
import { pageMetadata } from '@/lib/seo';
import { QuestionSection } from '../../../../components/question';
import { Drevelen } from './_components/drevelen';
import { FifthSection } from './_components/fifthSection';
import { FourthSection } from './_components/fourthSection';
import { HealingExpanding } from './_components/healingExpanding';
import { ParqueteRenovation } from './_components/parqueteRenovation';
import { PlintenDeklijsten } from './_components/plinten-deklijsten';
import { Reparatie } from './_components/reparatie';
import { ThirdSection } from './_components/thirdSection';
import { VgroefFrezen } from './_components/vgroefFrezen';

export const metadata = pageMetadata(
  'Parketrenovatie',
  'Uw houten vloer weer als nieuw: schuren, lakken, oliën, hardwaxen en repareren door de parketspecialisten van GreenTeam. Bereken direct uw prijs.',
  '/parketrenovatie'
);

export default function ParketrenovatieVGroefFrezenPage() {
  return (
    <div className="flex flex-col  relative z-0 items-center w-full">
      <Hero imgSrc="/Parketrenovatie/hero.webp" />
      <ParqueteRenovation />
      <ThirdSection />
      <FourthSection />
      <FifthSection />
      <HealingExpanding />
      <Reparatie />
      <Drevelen />
      <VgroefFrezen />
      <PlintenDeklijsten />
      <RatingSection />
      <QuestionSection />
    </div>
  );
}
