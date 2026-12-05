'use client';

import Link from 'next/link';
import React from 'react';

import { appConfig } from '@/config';
import { InstagramLogo, TikTokIcon } from '../../icons/homePageIcons';
import { BodyText, BodyTextBold, BodyTextSemibold, HeadlineSemiboldLink } from '../../theme/typography';
import { FooterColumnInfo, footerColumnsInfo, topFooterLinks } from './footerConfig';

export const FooterColumn: React.FC<FooterColumnInfo> = ({ title, links, path }) => {
  return (
    <div className="flex flex-col w-[220px]  gap-[10px] ">
      {path ? (
        <Link href={path} className="font-bold text-primaryDefault hover:text-secondaryDefault">
          {title}
        </Link>
      ) : (
        <p className="font-bold text-primaryDefault ">{title}</p>
      )}
      <div className="flex flex-col gap-2">
        {links.map((link) =>
          link.path ? (
            <Link href={link.path} className="cursor-pointer hover:text-primaryDefault" key={link.name}>
              {link.name}
            </Link>
          ) : (
            <p key={link.name}>{link.name}</p>
          )
        )}
      </div>
    </div>
  );
};

export const FooterTopSection = () => {
  return (
    <div className="flex items-center justify-between">
      <Link href="/">
        <img alt="GreenTeam logo" src={appConfig.logoSrcImg} />
      </Link>
      <div className="flex gap-4 px-6">
        {topFooterLinks.map((link) =>
          link.path ? (
            <HeadlineSemiboldLink href={link.path} className="hover:text-primaryDefault" key={link.name}>
              {link.name}
            </HeadlineSemiboldLink>
          ) : (
            <p key={link.name}>{link.name}</p>
          )
        )}
        <div className="flex gap-[22px] items-center  px-6">
          <div className="cursor-pointer" onClick={() => window.open(appConfig.instagramAccount, '_blank')}>
            <InstagramLogo />
          </div>
          <div className="cursor-pointer" onClick={() => window.open(appConfig.tiktokAccount, '_blank')}>
            <TikTokIcon />
          </div>
        </div>
      </div>
    </div>
  );
};

export const FooterLightBorder = () => <div className="bg-black20 h-[1px] bg-opacity-20 w-full "></div>;

const FooterColumns = () => {
  return (
    <div className="flex flex-col gap-[44px] w-full text-[12px]">
      <div className="flex gap-[71px] ">
        {footerColumnsInfo.slice(0, 5).map((columnInfo) => (
          <FooterColumn key={columnInfo.title} {...columnInfo} />
        ))}
      </div>
      <div className="flex gap-[71px] ">
        {footerColumnsInfo.slice(5).map((columnInfo) => (
          <FooterColumn {...columnInfo} key={columnInfo.title} />
        ))}
      </div>
    </div>
  );
};

const FooterBottomSection = () => {
  return (
    <>
      <div className="flex flex-col gap-[10px]">
        <BodyTextBold>Openingstijden</BodyTextBold>
        <div className="flex gap-[15px] ">
          {appConfig.openingTimes.map((openingTime) => (
            <div className="flex gap-2" key={openingTime.day}>
              <BodyTextSemibold>{openingTime.day}:</BodyTextSemibold>
              <BodyText>{openingTime.time}</BodyText>
            </div>
          ))}
        </div>
      </div>
      <div className="flex justify-between">
        <BodyTextBold className="text-primaryDefault">
          GreenTeam is ontwikkeld door{' '}
          <a href="https://www.achieve.nl/" className="hover:text-secondaryDefault" target="_blank">
            Achieve.nl
          </a>{' '}
          © {new Date().getFullYear()}.
        </BodyTextBold>
        <BodyTextSemibold className="text-primaryDefault">
          <Link className="hover:text-secondaryDefault" href="/algemene-voorwaarden">
            Algemene Voorwaardenㆍ
          </Link>
          <Link className="hover:text-secondaryDefault" href="/privacy-policy">
            Privacy Policy
          </Link>
        </BodyTextSemibold>
      </div>
    </>
  );
};

export const DesktopFooter = () => {
  return (
    <div className="items-center justify-center hidden w-full lg:flex bg-lightGray ">
      <div className="flex max-w-[1540px] py-[55px]  px-[120px] w-full flex-col   gap-[44px]">
        <FooterTopSection />
        <FooterLightBorder />
        <FooterColumns />
        <FooterLightBorder />
        <FooterBottomSection />
      </div>
    </div>
  );
};
