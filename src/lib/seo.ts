import { Metadata } from 'next';

export const SITE_NAME = 'GreenTeam';
export const SITE_URL = 'https://www.greenteam.nl';

type PageMetadataOptions = {
  /** Canonical path when this page duplicates another one */
  canonical?: string;
  /** Use the title as-is, without the " | GreenTeam" suffix */
  absoluteTitle?: boolean;
  noIndex?: boolean;
};

/** Title, description, canonical URL and social preview for one page. */
export function pageMetadata(
  title: string,
  description: string,
  path: string,
  { canonical, absoluteTitle, noIndex }: PageMetadataOptions = {}
): Metadata {
  const url = canonical ?? path;
  const fullTitle = absoluteTitle ? title : `${title} | ${SITE_NAME}`;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: SITE_NAME,
      locale: 'nl_NL',
      type: 'website',
      images: '/og-image.jpg',
    },
    ...(noIndex ? { robots: { index: false, follow: true } } : {}),
  };
}
