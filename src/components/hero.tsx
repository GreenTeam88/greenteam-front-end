'use client';

import React from 'react';

import { DynamicMultiStepForm } from '@/components/calculators/dynamic';
import { cn } from '@/lib/tailwind';
import CTAButtons from './CTAButtons';
import { PenUnderline } from './ui/PenUnderline';

export type HeroProps = {
  imgSrc?: string;
  imgClassName?: string;
  // When provided, skips category selection and loads this calculator directly
  calculatorSlug?: string;
  /** @deprecated Use calculatorSlug instead */
  category?: string;
};

export const HeroTitle: React.FC<{ className?: string }> = ({ className }) => (
  <h5 className={cn('font-bold text-[32px] lg:text-[40px] mb-4', className)}>
    <span className="px-4 py-3 pb-4 bg-primaryDefault text-[#F3F7F5] rounded-lg box-decoration-clone">
      <PenUnderline>Zorgeloos</PenUnderline> een klus uitbesteden tegen{' '}
      <PenUnderline underlineClassName="-bottom-0">een scherpe</PenUnderline> prijs.
    </span>
  </h5>
);

/** Mobile only: hero image(s) as a banner with the title over it */
export const MobileHeroBanner: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="relative w-full h-[280px] overflow-hidden rounded-[10px] lg:hidden">
    {children}
    <div className="absolute inset-x-0 bottom-0 z-10 px-3 pb-4">
      <HeroTitle className="text-[24px] leading-[2.05] mb-0" />
    </div>
  </div>
);

export const ParagraphSection = () => {
  return (
    <div className="flex  relative items-start z-10 gap-[86px]">
      <div className="flex flex-col items-start gap-[44px] max-w-[627px]">
        <div className="flex flex-col w-full gap-[22px]">
          {/* on mobile the title is shown over the banner image */}
          <HeroTitle className="hidden lg:block" />
          <p className="max-w-[590px] break-words">
            <span className="px-4 py-1 lg:py-2 text-[#0B0B0B] bg-[#F3F7F5] rounded-lg box-decoration-clone">
              Gedreven door vakmanschap gaan we samen op zoek naar een passende en duurzame oplossing voor uw project.
            </span>
          </p>
        </div>
        <CTAButtons />
      </div>
    </div>
  );
};

export const Hero: React.FC<HeroProps> = ({ imgSrc, imgClassName, calculatorSlug }) => {
  return (
    <div className="relative flex flex-col items-center justify-center w-full px-2 py-6 lg:flex-row h-fit ">
      <MobileHeroBanner>
        <img alt="" src={imgSrc || '/hero.webp'} className="absolute inset-0 object-cover w-full h-full" />
      </MobileHeroBanner>
      <img
        alt=""
        src={imgSrc || '/hero.webp'}
        className={cn('absolute  hidden lg:block w-full h-full object-cover top-0 left-0 z-0', imgClassName)}
      />

      <div className=" relative flex-col lg:flex-row z-2 max-w-full lg:min-h-[470px] pt-8 pb-16 lg:py-0 gap-[86px] px-2 lg:px-[120px] w-[1440px] flex items-center ">
        <ParagraphSection />

        {/* Dynamic calculator with category selection as first step */}
        <DynamicMultiStepForm calculatorSlug={calculatorSlug} />
      </div>
    </div>
  );
};
