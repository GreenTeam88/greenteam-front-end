'use client';

import { AnimatePresence, motion } from 'framer-motion';
import * as React from 'react';

import { DynamicMultiStepForm } from './calculators/dynamic';
import { HeroProps, ParagraphSection } from './hero';

const SLIDES = [
  { id: 1, src: '/home-page.webp', alt: 'Vloer en trap gerenoveerd door GreenTeam' },
  { id: 2, src: '/home-page-2.webp', alt: 'Interieur met een nieuwe vloer van GreenTeam' },
  { id: 3, src: '/home-page-3.webp', alt: 'Woonruimte met een vloer en trap van GreenTeam' },
];

/**
 * 2026-05-28
 * @author abdelhafid
 * @returns JSX
 */
export default function CarouselHero({ calculatorSlug }: HeroProps) {
  const [index, setIndex] = React.useState(0);
  const TIMEOUT = 6000;

  React.useEffect(() => {
    const timer = setTimeout(() => {
      setIndex((prev) => (prev + 1) % SLIDES.length);
    }, TIMEOUT);

    return () => clearTimeout(timer);
  }, [index]);

  return (
    <div className="relative flex flex-col items-center justify-center w-full px-2 py-6 overflow-hidden lg:flex-row h-fit">
      {/* mobile: images as a banner above the content */}
      <div className="relative w-full h-[220px] overflow-hidden rounded-[10px] lg:hidden">
        <AnimatePresence mode="popLayout">
          <motion.img
            key={SLIDES[index].id}
            src={SLIDES[index].src}
            alt={SLIDES[index].alt}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: 'easeInOut' }}
            className="absolute inset-0 object-cover w-full h-full"
          />
        </AnimatePresence>
      </div>

      <div className="absolute inset-0 z-0 hidden lg:block">
        <AnimatePresence mode="popLayout">
          <motion.img
            key={SLIDES[index].id}
            src={SLIDES[index].src}
            alt={SLIDES[index].alt}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: 'easeInOut' }}
            className="object-cover w-full h-full"
          />
        </AnimatePresence>
      </div>

      <div className="relative z-10 flex-col lg:flex-row max-w-full lg:min-h-[470px] pt-8 pb-16 lg:py-0 gap-[86px] px-2 lg:px-[120px] w-[1440] flex items-center">
        <ParagraphSection />

        {/* Dynamic calculator with category selection as first step */}
        <DynamicMultiStepForm calculatorSlug={calculatorSlug} />
      </div>
    </div>
  );
}
