import { pagesMap } from '@/config/pages';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata(
  'Bedankt voor uw aanvraag',
  'Bedankt voor uw aanvraag bij GreenTeam. We nemen zo snel mogelijk contact met u op.',
  '/bedankt',
  { noIndex: true }
);

function ThankYouPage({ searchParams }: { searchParams: { [key: string]: string } }) {
  return pagesMap[searchParams.page] || pagesMap['/'];
}

export default ThankYouPage;
