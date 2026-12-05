import { Hero } from '@/components/hero';
import { PhoneNumberSection } from '@/components/phoneNumberSection';
import { pageMetadata } from '@/lib/seo';
import { ContactSection } from '../_components/contactSection';
// import { Hero } from '../_components/hero';
import { ContactFormSection } from './_components/contactFormSection';
import { ContactFAQs } from './_components/faqSection';

export const metadata = pageMetadata(
  'Contact',
  'Neem contact op met GreenTeam. Bel 085 401 93 45, mail info@greenteam.nl of plan gratis thuisadvies voor uw vloer of trap.',
  '/contact'
);

function ContactPage() {
  return (
    <div className="flex w-full bg-bgColor items-center flex-col">
      <Hero />
      <ContactFormSection />
      <ContactFAQs />
      <ContactSection />
      <PhoneNumberSection />
    </div>
  );
}

export default ContactPage;
