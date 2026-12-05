'use client';

import clsx from 'clsx';
import { AnimatePresence, motion, useAnimation, useMotionValueEvent, useScroll } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import React, { Dispatch, SetStateAction, useEffect, useRef, useState } from 'react';

import AnnouncementTicker from '@/components/AnnouncementTicker';
import { appConfig } from '@/config';
import { cn } from '@/lib/tailwind';
import { DropDownIcon } from '../../icons/arrows';
import { InstagramLogo, TikTokIcon } from '../../icons/homePageIcons';
import { SecondaryBtnLink } from '../../theme/buttons';
import { BodyText } from '../../theme/typography';

// NOTE: types needed for the header

// a simple route with a path
interface RouteWithPath {
  name: string;
  path: string;
}

// information about  a column in the header menu when hovering for a link
type HeaderColumnInfo = {
  title?: string;
  link?: string;
  subPages?: (RouteWithPath | { name: string; subPages: RouteWithPath[] })[];
};

// a link can either display subPages in the menu or it can have a direct path to a certain page
type HeaderRoute = {
  name: string;
  path?: string;
  columns?: HeaderColumnInfo[][];
};

// basic routes (on the top section of the header)
export const basicRoutes: HeaderRoute[] = [
  {
    name: 'Home',
    path: '/',
  },
  {
    name: 'Over ons',
    path: '/over-ons',
  },
  {
    name: 'Diensten',
    path: '/diensten',
    columns: [
      [
        {
          link: '/parketrenovatie',
          title: 'Parketrenovatie',
          subPages: [
            { name: ' Schuren en polijsten', path: '/parketrenovatie/schuren-en-polijsten' },
            { name: ' Schuren en lakken', path: '/parketrenovatie/schuren-en-lakken' },
            { name: ' Schuren en oliën', path: '/parketrenovatie/schuren-en-olien' },
            { name: ' Schuren en hardwaxen', path: '/parketrenovatie/schuren-en-hardwaxen' },
            { name: ' Aanhelen / Uitbreiden', path: '/parketrenovatie/aanhelen-uitbreiden' },
            { name: ' Reparatie', path: '/parketrenovatie/reparatie' },
            { name: ' Drevelen', path: '/parketrenovatie/drevelen' },
            { name: ' V-groef frezen', path: '/parketrenovatie/v-groef-frezen' },
            { name: ' Plinten & Deklijsten', path: '/parketrenovatie/plinten-en-deklijsten' },
          ],
        },
      ],
      [
        {
          link: '/vloeren-leggen',
          title: 'Vloeren leggen',
          subPages: [
            { name: 'Parket', path: '/vloeren-leggen/parket' },
            { name: 'Laminaat', path: '/vloeren-leggen/laminaat' },
            { name: 'PVC (plak en click)', path: '/vloeren-leggen/pvc' },
            { name: 'Tapijt', path: '/vloeren-leggen/tapijt' },
            { name: 'Linoleum', path: '/vloeren-leggen/linoleum' },
            { name: 'Vinyl', path: '/vloeren-leggen/vinyl' },
          ],
        },
        {
          link: '/vloeren-leggen',
          title: 'Type vloeren',
          subPages: [
            { name: 'Visgraat', path: '/vloeren-leggen/visgraat' },
            { name: 'Walvisgraat', path: '/vloeren-leggen/walvisgraat' },
            { name: 'Hongaarse punt', path: '/vloeren-leggen/hongaarse-punt' },
            { name: 'Weense punt', path: '/vloeren-leggen/weense-punt' },
            { name: 'PVC Tegels', path: '/vloeren-leggen/pvc-tegels' },
            { name: 'Mozaïek of patroon', path: '/vloeren-leggen/mozaiek-of-patroon' },
            { name: 'Hexagon & 3D', path: '/vloeren-leggen/hexagon-&-3d' },
            { name: 'Tapis', path: '/vloeren-leggen/tapis' },
            { name: 'Bourgogne', path: '/vloeren-leggen/bourgogne' },
          ],
        },
      ],
      [
        {
          link: '/traprenovatie',
          title: 'Traprenovatie',
          subPages: [
            { name: 'Standaard tapijt', path: '/traprenovatie/bekleden-met-tapijt' },
            { name: 'Traploper', path: '/traprenovatie/bekleden-met-tapijt' },
            { name: 'Sisal & bouclé', path: '/traprenovatie/bekleden-met-tapijt' },
            { name: 'Tapijt met patroon', path: '/traprenovatie/bekleden-met-tapijt' },
            { name: 'Visgraat tapijt', path: '/traprenovatie/bekleden-met-tapijt' },

            // section separator
            { name: '', path: '' },

            { name: 'PVC', path: '/traprenovatie/bekleden-met-pvc' },
            { name: 'Laminaat', path: '/traprenovatie/bekleden-met-laminaat' },
            { name: 'Hout', path: '/traprenovatie/bekleden-met-hout' },
            { name: 'Linoleum', path: '/traprenovatie/bekleden-met-linoleum' },
            { name: 'Schuren en behandelen', path: '/traprenovatie/schuren-en-behandelen' },
            { name: 'Schuren en schilderen', path: '/traprenovatie/schuren-en-schilderen' },
          ],
        },
        {
          link: '/traprenovatie',
          title: 'Type trappen',
          subPages: [
            { name: 'Open trap', path: '/traprenovatie/open-trap' },
            { name: 'Dichte trap', path: '/traprenovatie/dichte-trap' },
            { name: 'Verlichting', path: '/traprenovatie/verlichting' },
          ],
        },
      ],
      [
        {
          link: '/vloerverwarming',
          title: 'Vloerverwarming',
          subPages: [
            { name: 'Infrezen in zandcement', path: '/vloerverwarming' },
            { name: 'Infrezen in anhydriet', path: '/vloerverwarming' },
            { name: 'Infrezen in beton', path: '/vloerverwarming' },
            { name: 'Infrezen in Fermacell', path: '/vloerverwarming' },
            { name: 'Infrezen in Knauf Brio', path: '/vloerverwarming' },
            { name: 'Infrezen in tegels', path: '/vloerverwarming' },
            { name: 'Infrezen in plavuizen', path: '/vloerverwarming' },
            { name: 'Infrezen in grind', path: '/vloerverwarming' },
            { name: 'Noppenplaten', path: '/vloerverwarming' },
            { name: 'Krimpnetten', path: '/vloerverwarming' },
            { name: 'Tackerplaten', path: '/vloerverwarming' },
          ],
        },
      ],
      [
        {
          link: '/tegelen',
          title: 'Tegelen',
          subPages: [
            { name: 'Vloeren en wanden', path: '/tegelen' },
            { name: 'Badkamers', path: '/tegelen' },
            { name: 'Toiletten', path: '/tegelen' },
            { name: 'Keukens', path: '/tegelen' },
            { name: 'Terrassen en balkons', path: '/tegelen' },
            { name: 'Wasruimtes en bijkeukens', path: '/tegelen' },
            { name: 'Entrees en hallen', path: '/tegelen' },
          ],
        },
      ],
    ],
  },
  {
    name: 'Zakelijk',
    path: '/zakelijk',
  },
  {
    name: 'Veelgestelde vragen',
    path: '/veelgestelde-vragen',
  },
  {
    name: 'Contact',
    path: '/contact',
  },
];
// all the routes for the header with all the menu and columns info
const headerRoutes: HeaderRoute[] = [
  ...basicRoutes,
  {
    name: 'Parketrenovatie',
    path: '/parketrenovatie/',
    columns: [
      [
        {
          link: '',
          title: '',
          subPages: [
            { name: ' Schuren en polijsten', path: '/parketrenovatie/schuren-en-polijsten' },
            { name: ' Schuren en lakken', path: '/parketrenovatie/schuren-en-lakken' },
            { name: ' Schuren en oliën', path: '/parketrenovatie/schuren-en-olien' },
            { name: ' Schuren en hardwaxen', path: '/parketrenovatie/schuren-en-hardwaxen' },
            { name: ' Aanhelen / Uitbreiden', path: '/parketrenovatie/aanhelen-uitbreiden' },
            { name: ' Reparatie', path: '/parketrenovatie/reparatie' },
            { name: ' Drevelen', path: '/parketrenovatie/drevelen' },
            { name: ' V-groef frezen', path: '/parketrenovatie/v-groef-frezen' },
            { name: ' Plinten & Deklijsten', path: '/parketrenovatie/plinten-en-deklijsten' },
          ],
        },
      ],
    ],
  },
  {
    name: 'Vloeren leggen',
    path: '/vloeren-leggen',
    columns: [
      [
        {
          link: '',
          title: '',
          subPages: [
            { name: 'Parket', path: '/vloeren-leggen/parket' },
            { name: 'Laminaat', path: '/vloeren-leggen/laminaat' },
            { name: 'PVC (plak en click)', path: '/vloeren-leggen/pvc' },
            { name: 'Tapijt', path: '/vloeren-leggen/tapijt' },
            { name: 'Linoleum', path: '/vloeren-leggen/linoleum' },
            { name: 'Vinyl', path: '/vloeren-leggen/vinyl' },
          ],
        },
        {
          link: '/vloeren-leggen',
          title: 'Type vloeren',
          subPages: [
            { name: 'Visgraat', path: '/vloeren-leggen/visgraat' },
            { name: 'Walvisgraat', path: '/vloeren-leggen/walvisgraat' },
            { name: 'Hongaarse punt', path: '/vloeren-leggen/hongaarse-punt' },
            { name: 'Weense punt', path: '/vloeren-leggen/weense-punt' },
            { name: 'PVC Tegels', path: '/vloeren-leggen/pvc-tegels' },
            { name: 'Mozaïek of patroon', path: '/vloeren-leggen/mozaiek-of-patroon' },
            { name: 'Hexagon & 3D', path: '/vloeren-leggen/hexagon-&-3d' },
            { name: 'Tapis', path: '/vloeren-leggen/tapis' },
            { name: 'Bourgogne', path: '/vloeren-leggen/bourgogne' },
          ],
        },
      ],
    ],
  },
  {
    path: '/traprenovatie',
    name: 'Traprenovatie',
    columns: [
      [
        {
          link: '',
          title: '',
          subPages: [
            { name: 'Standaard tapijt', path: '/traprenovatie/bekleden-met-tapijt' },
            { name: 'Traploper', path: '/traprenovatie/bekleden-met-tapijt' },
            { name: 'Sisal & bouclé', path: '/traprenovatie/bekleden-met-tapijt' },
            { name: 'Tapijt met patroon', path: '/traprenovatie/bekleden-met-tapijt' },
            { name: 'Visgraat tapijt', path: '/traprenovatie/bekleden-met-tapijt' },

            // section separator
            { name: '', path: '' },

            { name: 'PVC', path: '/traprenovatie/bekleden-met-pvc' },
            { name: 'Laminaat', path: '/traprenovatie/bekleden-met-laminaat' },
            { name: 'Hout', path: '/traprenovatie/bekleden-met-hout' },
            { name: 'Linoleum', path: '/traprenovatie/bekleden-met-linoleum' },
            { name: 'Schuren en behandelen', path: '/traprenovatie/schuren-en-behandelen' },
            { name: 'Schuren en schilderen', path: '/traprenovatie/schuren-en-schilderen' },
          ],
        },
        {
          link: '/traprenovatie',
          title: 'Type trappen',
          subPages: [
            { name: 'Open trap', path: '/traprenovatie/open-trap' },
            { name: 'Dichte trap', path: '/traprenovatie/dichte-trap' },
            { name: 'Verlichting', path: '/traprenovatie/verlichting' },
          ],
        },
      ],
    ],
  },
  {
    path: '/vloerverwarming',
    name: 'Vloerverwarming',
    columns: [
      [
        {
          link: '',
          title: '',
          subPages: [
            { name: 'Infrezen in zandcement', path: '/vloerverwarming' },
            { name: 'Infrezen in anhydriet', path: '/vloerverwarming' },
            { name: 'Infrezen in beton', path: '/vloerverwarming' },
            { name: 'Infrezen in Fermacell', path: '/vloerverwarming' },
            { name: 'Infrezen in Knauf Brio', path: '/vloerverwarming' },
            { name: 'Infrezen in tegels', path: '/vloerverwarming' },
            { name: 'Infrezen in plavuizen', path: '/vloerverwarming' },
            { name: 'Infrezen in grind', path: '/vloerverwarming' },
            { name: 'Noppenplaten', path: '/vloerverwarming' },
            { name: 'Krimpnetten', path: '/vloerverwarming' },
            { name: 'Tackerplaten', path: '/vloerverwarming' },
          ],
        },
      ],
    ],
  },
  {
    name: 'Tegelen',
    path: '/tegelen',
    columns: [
      [
        {
          link: '',
          title: '',
          subPages: [
            { name: 'Vloeren en wanden', path: '/tegelen' },
            { name: 'Badkamers', path: '/tegelen' },
            { name: 'Toiletten', path: '/tegelen' },
            { name: 'Keukens', path: '/tegelen' },
            { name: 'Terrassen en balkons', path: '/tegelen' },
            { name: 'Wasruimtes en bijkeukens', path: '/tegelen' },
            { name: 'Entrees en hallen', path: '/tegelen' },
          ],
        },
      ],
    ],
  },
];

// a single item in a colmun in the menu (the menu that apears when we hover over a certain link)
const HeaderColumnItem: React.FC<
  (
    | RouteWithPath
    | {
        name: string;
        subPages: RouteWithPath[];
      }
  ) & { setHoveredLink: Dispatch<SetStateAction<string>> }
> = (props) => {
  const [isOpened, setIsOpened] = useState(false);
  const { setHoveredLink, ...routeInfo } = props;
  const pathname = usePathname();

  useEffect(() => {
    setIsOpened(false);
  }, [pathname]);

  const hasSubPages = 'subPages' in routeInfo && routeInfo.subPages.length;

  if (routeInfo.name === '') return <div className="mb-3" />;

  return (
    <div className="flex flex-col">
      {hasSubPages ? (
        <h5
          key={routeInfo.name}
          onClick={() => setIsOpened((val) => !val)}
          className={clsx(
            'text-sm flex  items-center hover:text-primaryDefault group whitespace-nowrap cursor-pointer',
            {
              'text-primaryDefault': isOpened,
            }
          )}
        >
          {routeInfo.name}
          {/* {hasSubPages && <img src="/icons/dropDown.svg" className={cn('mx-2 inline', { 'rotate-180': isOpened })} />} */}

          <span className={cn('mx-2 inline', { 'rotate-180': isOpened })}>
            <DropDownIcon className={cn('group-hover:stroke-primaryDefault', { 'stroke-primaryDefault': isOpened })} />
          </span>
        </h5>
      ) : (
        <Link
          href={'path' in routeInfo ? routeInfo.path : '/'}
          key={routeInfo.name}
          onClick={() => setHoveredLink('')}
          className={clsx(
            'text-sm flex items-center hover:text-primaryDefault group whitespace-nowrap cursor-pointer',
            {
              'text-primaryDefault': isOpened,
            }
          )}
        >
          {routeInfo.name}
        </Link>
      )}
      {'subPages' in routeInfo && isOpened && (
        <div className="flex flex-col pl-3">
          {'subPages' in routeInfo &&
            routeInfo.subPages &&
            routeInfo.subPages.map((item) => (
              <Link
                href={item.path}
                key={`${routeInfo.name}-${item.name}`}
                onClick={() => setHoveredLink('')}
                className="w-full text-sm cursor-pointer hover:text-primaryDefault"
              >
                {item.name}
              </Link>
            ))}
        </div>
      )}
    </div>
  );
};

// a column in the menu (when hovering over a certain link)

const HeaderColumn: React.FC<
  { columnItem: HeaderColumnInfo[] } & { index: number; setHoveredLink: Dispatch<SetStateAction<string>> }
> = ({ columnItem, setHoveredLink }) => {
  return (
    <div className="flex flex-col gap-8">
      {columnItem.map(({ link, subPages, title }, index) => (
        <div key={index} className="flex flex-col gap-[11px]">
          {title && (
            <Link
              href={link!}
              onClick={() => setHoveredLink('')}
              className="text-sm font-semibold hover:text-secondaryDefault text-primaryDefault "
            >
              {title}
            </Link>
          )}
          <div className="flex w-[180px] flex-col gap-1">
            {subPages?.map((subPage) => (
              <HeaderColumnItem key={subPage.name} {...subPage} setHoveredLink={setHoveredLink} />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

// the menu that apears when hovering over a certain link
const HeaderColumns: React.FC<{ hoveredLink: string; setHoveredLink: Dispatch<SetStateAction<string>> }> = ({
  hoveredLink,
  setHoveredLink,
}) => {
  const hoveredRoute = headerRoutes.find((route) => route.name === hoveredLink);
  const hoveredRouteColumns = hoveredRoute && 'columns' in hoveredRoute && hoveredRoute.columns;
  if (!hoveredRouteColumns) return null;
  return (
    <div className="flex  gap-[33px] py-[22px]  px-[44px]">
      {hoveredRouteColumns.map((columnItem, index) => (
        <HeaderColumn key={index} columnItem={columnItem} index={index} setHoveredLink={setHoveredLink} />
      ))}
    </div>
  );
};

// the top section of the header that includes logo and social links
export const HeaderLogo: React.FC<{ className?: string }> = ({ className }) => (
  <Link href="/" className={cn('shrink-0 w-[180px] h-[60px] relative', className)}>
    <Image src={appConfig.logoSrcImg} alt="GreenTeam Logo" className="object-contain" fill />
  </Link>
);

export const HeaderTopSection: React.FC<{ hideLogo?: boolean }> = ({ hideLogo }) => {
  return (
    <div className="flex items-center justify-between w-full px-8 bg-white">
      {/* when the logo is rendered outside (centered over both rows), keep its space */}
      {hideLogo ? <div className="shrink-0 w-[180px] h-[60px]" /> : <HeaderLogo />}
      <div className="flex items-center justify-center shrink-0">
        {/* the section that includes the bold links */}
        <HeaderLinksSection />
      </div>
      <div className="flex items-center gap-8">
        <div className="flex gap-[22px] items-center ">
          <div className="cursor-pointer " onClick={() => window.open(appConfig.instagramAccount, '_blank')}>
            <InstagramLogo />
          </div>
          <div className="cursor-pointer " onClick={() => window.open(appConfig.tiktokAccount, '_blank')}>
            <TikTokIcon />
          </div>
        </div>
        {/* removing secondary button default hovering */}
        <SecondaryBtnLink href="/offerte">Offerte aanvragen</SecondaryBtnLink>
      </div>
    </div>
  );
};

// a link inside the header in the first row (bold links)
export const HeaderBoldLink: React.FC<{
  route: HeaderRoute;
  hoveredLink: string;
  index: number;
  setHoveredLink: Dispatch<SetStateAction<string>>;
}> = ({ route, index, hoveredLink, setHoveredLink }) => {
  const path = 'path' in route && route.path;
  const columns = 'columns' in route && route.columns;
  return (
    <>
      <div className={cn('flex  items-center  cursor-pointer')}>
        {path ? (
          <Link
            onMouseOver={() => setHoveredLink(route.name)}
            href={route.path as string}
            className={cn('font-bold flex w-fit group items-center text-[16px] duration-300 transition-colors', {
              'text-secondaryDefault': hoveredLink === route.name,
            })}
          >
            {route.name}

            {/* {columns && <img width={15} src="/icons/dropDown.svg" className="inline mx-2" />} */}
            {columns && (
              <div className={cn('mx-2')}>
                <DropDownIcon
                  className={cn('block mx-2 duration-300 transition-transform origin-center stroke-[2.25]', {
                    'stroke-secondaryDefault rotate-180': hoveredLink === route.name,
                  })}
                />
              </div>
            )}
          </Link>
        ) : (
          <h3
            onMouseOver={() => setHoveredLink(route.name)}
            className={cn('font-bold w-fit text-[16px]', {
              'text-secondaryDefault': hoveredLink === route.name,
            })}
          >
            {route.name}
            {columns && <Image width={15} height={15} src="/icons/dropDown.svg" alt="" className="inline mx-2" />}
          </h3>
        )}
      </div>
      {/* not making a border at the last element of the line  */}
      {index !== 5 && <div className="h-[19px] border-[#E5E5E5] border-[1.64px]"></div>}
    </>
  );
};

const DropDownColumnLink: React.FC<
  | RouteWithPath
  | {
      name: string;
      path?: string;
      subPages: RouteWithPath[];
    }
> = (page) => {
  const [openSubPages, setOpenSubPages] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setOpenSubPages(false);
  }, [pathname]);

  const pageSubpages = 'subPages' in page && page.subPages;

  if (page.name === '') return <div className="py-2" />;

  return (
    <div className="relative flex flex-col gap-1">
      {page.path ? (
        <Link
          href={(page.path as string) || '/'}
          // onClick={() => setOpenSubPages((val) => !val)}
          className="text-sm flex items-center   hover:text-primaryDefault relative group w-full min-w-[160px] text-black text-opacity-80"
        >
          {page.name}
          {pageSubpages && (
            // <span className={cn('mx-2 inline')}>
            <div className={cn('mx-2', { 'rotate-180 ': openSubPages })}>
              <DropDownIcon
                className={cn('group-hover:stroke-primaryDefault   block mx-2', {
                  'stroke-primaryDefault': openSubPages,
                })}
              />
            </div>
            // </span>
          )}
        </Link>
      ) : (
        <BodyText
          onClick={() => setOpenSubPages((val) => !val)}
          className="text-sm flex items-center   hover:text-primaryDefault relative group w-full min-w-[160px] text-black text-opacity-80"
        >
          {page.name}
          {pageSubpages && (
            // <span className={cn('mx-2 inline')}>
            <div className={cn('mx-2', { 'rotate-180 ': openSubPages })}>
              <DropDownIcon
                className={cn('group-hover:stroke-primaryDefault   block mx-2', {
                  'stroke-primaryDefault': openSubPages,
                })}
              />
            </div>
            // </span>
          )}
        </BodyText>
      )}
      {pageSubpages && openSubPages && (
        <div className="flex flex-col gap-1 px-2">
          {pageSubpages.map((subPage) => (
            <Link
              href={subPage.path}
              key={subPage.name}
              className="text-sm whitespace-nowrap   hover:text-primaryDefault  w-full min-w-[160px] text-black text-opacity-80"
            >
              {subPage.name}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

// a silgle column for the dropDown
const DropDownColumn: React.FC<{ routeName: string }> = ({ routeName }) => {
  const hoveredRoute = headerRoutes.find((route) => route.name === routeName);
  const hoveredRouteColumn =
    hoveredRoute && 'columns' in hoveredRoute && hoveredRoute.columns && hoveredRoute.columns[0];
  if (!hoveredRouteColumn) return null;
  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, x: '-50%', y: 20, rotateX: -15 }}
        animate={{ opacity: 1, x: '-50%', y: 0, rotateX: 0 }}
        exit={{ opacity: 0, x: '-50%', y: 10, rotateX: -10 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className="flex absolute bg-white top-[29px] w-fit flex-col left-1/2 -translate-x-1/2 gap-1 py-[22px] px-[44px]  border rounded-[10px] border-blackDark  border-opacity-20 origin-top will-change-transform space-y-2"
      >
        {hoveredRouteColumn.map((column, index) => (
          <div key={index}>
            {column.title && (
              <Link
                href={column.link!}
                className="text-sm font-semibold hover:text-secondaryDefault text-primaryDefault"
              >
                {column.title}
              </Link>
            )}
            {column.subPages?.map((page) => <DropDownColumnLink key={page.name} {...page} />)}
          </div>
        ))}
      </motion.div>
    </AnimatePresence>
  );
};

// a link in the header in the second row (non bold link)
export const HeaderLink: React.FC<{
  route: HeaderRoute;
  index: number;
}> = ({ route, index }) => {
  const [showDropDown, setShowDropDown] = useState(false);
  const [clientSide, setClientSide] = useState(false);
  const lastScrollTop = useRef<number>(clientSide ? window.pageYOffset || document.documentElement.scrollTop : 0);
  const pathname = usePathname();

  useEffect(() => {
    setShowDropDown(false);
  }, [pathname]);

  // writing the logic of the dropdowns hiding and displaying
  useEffect(() => {
    setClientSide(true);
    const handleScroll = async () => {
      const currentScrollTop = clientSide ? window.pageYOffset || document.documentElement.scrollTop : 0;
      //if the user scroll down we want to hide the dropdowns
      if (currentScrollTop >= lastScrollTop.current) {
        await setShowDropDown(false);
      }
      lastScrollTop.current = currentScrollTop;
    };
    // adding and removing events only on browser (client side)
    if (clientSide) window.addEventListener('scroll', handleScroll);

    return () => {
      if (clientSide) window.removeEventListener('scroll', handleScroll);
    };
  }, [lastScrollTop, clientSide]);

  return (
    <>
      <div
        onMouseLeave={() => setShowDropDown(false)}
        onMouseOver={() => setShowDropDown(true)}
        className="flex relative min-h-[30px] items-center cursor-pointer [perspective:1000px]"
      >
        <Link
          href={route.path || '/'}
          className={cn('text-[16px] flex h-fit items-center leading-tight duration-300 transition-colors gap-1', {
            'text-secondaryDefault': showDropDown,
          })}
        >
          {route.name}
          {'columns' in route && route.columns && (
            <div className="">
              <DropDownIcon
                className={cn(
                  'group-hover:stroke-secondaryDefault mx-3 duration-300 transition-transform origin-center',
                  {
                    'stroke-secondaryDefault rotate-180': showDropDown,
                  }
                )}
              />
            </div>
          )}
        </Link>
        {showDropDown && <DropDownColumn routeName={route.name} />}
      </div>
      {/* not making a border at the last element of the line  */}
      {index !== headerRoutes.length - 7 && <div className="h-[19px] border-[#E5E5E5] border-[1.64px]"></div>}
    </>
  );
};

// the links of the header including the first row (bold links)
export const HeaderLinksSection = () => {
  const [hoveredLink, setHoveredLink] = useState('');
  const hoveredLinkRouteIndex = headerRoutes.findIndex((route) => route.name === hoveredLink);
  const hoveredRoute = headerRoutes[hoveredLinkRouteIndex];

  const pathname = usePathname();

  useEffect(() => {
    setHoveredLink('');
  }, [pathname]);

  return (
    <div
      onMouseLeave={() => setHoveredLink('')}
      className="flex flex-col items-center [perspective:1000px] gap-[39px] relative  justify-center "
    >
      <div className="flex z-10   gap-[33px] py-1 w-full items-center">
        {headerRoutes.slice(0, 6).map((route, index) => (
          <HeaderBoldLink
            hoveredLink={hoveredLink}
            key={route.name}
            index={index}
            route={route}
            setHoveredLink={setHoveredLink}
          />
        ))}
      </div>

      <AnimatePresence>
        {hoveredLink && hoveredRoute && 'columns' in hoveredRoute && hoveredRoute.columns && (
          // the top is 30px if the hovered link at the first row (bold)
          // the top is 88px if the hovered link at the second row
          <motion.div
            key={hoveredLink}
            initial={{ opacity: 0, y: 20, rotateX: -15 }}
            animate={{ opacity: 1, y: 0, rotateX: 0 }}
            exit={{ opacity: 0, y: 10, rotateX: -10 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className={cn(
              'absolute z-10 border rounded-[10px] border-black20 border-opacity-20  w-fit bg-white origin-top will-change-transform',
              {
                'top-[88px]': hoveredLinkRouteIndex > 5,
                'top-[30px]': hoveredLinkRouteIndex <= 5,
              }
            )}
          >
            <HeaderColumns hoveredLink={hoveredLink} setHoveredLink={setHoveredLink}></HeaderColumns>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export const HeaderDropDowns = () => {
  const subHeaderHidingAnimation = useAnimation();
  const [clientSide, setClientSide] = useState(false);
  const lastScrollTop = useRef<number>(clientSide ? window.pageYOffset || document.documentElement.scrollTop : 0);
  const hideSubHeader = async () => {
    await subHeaderHidingAnimation.start({ y: -200 });
  };

  const displaySubHeader = () => {
    subHeaderHidingAnimation.start({ y: 0, transition: { bounce: false } });
  };

  // setting the client side to true so we can use the window object (to avoid the error : window is not defiened)
  useEffect(() => {
    setClientSide(true);
  }, []);

  // writing the logic of the dropdowns hiding and displaying
  useEffect(() => {
    const handleScroll = async () => {
      const currentScrollTop = clientSide ? window.pageYOffset || document.documentElement.scrollTop : 0;
      //if the user scroll down we want to hide the dropdowns
      if (currentScrollTop >= lastScrollTop.current) {
        await hideSubHeader();
      } else {
        // if the user scroll up we want to display the dropdowns
        displaySubHeader();
      }
      lastScrollTop.current = currentScrollTop;
    };
    // adding and removing events only on browser (client side)
    if (clientSide) window.addEventListener('scroll', handleScroll);

    return () => {
      if (clientSide) window.removeEventListener('scroll', handleScroll);
    };
  }, [lastScrollTop, clientSide]);
  return (
    <motion.div
      animate={subHeaderHidingAnimation}
      className="flex  bg-white  w-full z-0 pb-5  gap-[50px] justify-center items-center"
    >
      {headerRoutes.slice(6).map((route, index) => (
        <HeaderLink route={route} key={route.name} index={index} />
      ))}
    </motion.div>
  );
};

const DesktopHeader = () => {
  const { scrollY } = useScroll();
  const [isVisible, setIsVisible] = useState(true);

  const SCROLL_THRESHOLD = 50;

  useMotionValueEvent(scrollY, 'change', (latest: number) => {
    setIsVisible(latest < SCROLL_THRESHOLD);
  });

  return (
    <div className="fixed top-0 left-0 z-50 flex-col items-center hidden w-full lg:flex">
      <AnimatePresence>
        {isVisible && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="z-50 hidden w-full overflow-hidden lg:block"
          >
            <AnnouncementTicker />
          </motion.div>
        )}
      </AnimatePresence>
      <div className="relative w-full bg-white">
        {/* logo vertically centered over both white rows */}
        <HeaderLogo className="absolute z-[60] left-8 top-1/2 -translate-y-1/2" />
        <div className="z-50 items-center hidden w-full py-6 bg-white lg:flex">
          {/* the top section that includes the links and the social links */}
          <HeaderTopSection hideLogo />
        </div>
        {/* a section for the dropdowns (last row) */}
        <HeaderDropDowns />
      </div>
    </div>
  );
};

const MobileBoldLinkColumnSubpage: React.FC<
  | RouteWithPath
  | {
      name: string;
      subPages: RouteWithPath[];
    }
> = (subPage) => {
  const [isSubpagesOpened, setIsSubpagesOpened] = useState(false);
  const subPages = 'subPages' in subPage && subPage.subPages;

  if (subPage.name === '') return <div className="mb-3" />;

  return (
    <div className="flex flex-col py-2 pl-6 border-l border-primaryDefault first:mt-2 last:mb-2">
      {'path' in subPage && !subPages ? (
        <Link
          href={subPage.path}
          onClick={() => setIsSubpagesOpened((val) => !val)}
          className="text-lg   cursor-pointerflex flex items-center active:text-primaryDefault tracking-[-2%]"
        >
          {subPage.name}
          {subPages && (
            <Image
              src="/icons/dropDown.svg"
              alt=""
              width={16}
              height={16}
              className={cn('mx-4', { 'rotate-180': isSubpagesOpened })}
            />
          )}
        </Link>
      ) : (
        <p
          onClick={() => setIsSubpagesOpened((val) => !val)}
          className="text-lg   cursor-pointerflex flex items-center  tracking-[-2%]"
        >
          {subPage.name}
          {subPages && (
            <Image
              src="/icons/dropDown.svg"
              alt=""
              width={16}
              height={16}
              className={cn('mx-4', { 'rotate-180': isSubpagesOpened })}
            />
          )}
        </p>
      )}
      {subPages && isSubpagesOpened && (
        <div className="flex flex-col px-2 ">
          {subPages.map((subPage) => (
            <p key={subPage.name} className="text-base ">
              {subPage.name}
            </p>
          ))}
        </div>
      )}
    </div>
  );
};
const MobileBoldLinkColumn: React.FC<HeaderColumnInfo> = ({ subPages, title }) => {
  const [isSubpagesOpened, setIsSubpagesOpened] = useState(false);
  return (
    <div className="flex flex-col gap-1 py-2 pl-6 border-l border-primaryDefault first:mt-2 last:mb-2">
      <h4
        onClick={() => setIsSubpagesOpened((val) => !val)}
        className="text-[19px]  cursor-pointer  flex items-center "
      >
        {title}
        {subPages && (
          <Image
            src="/icons/dropDown.svg"
            alt=""
            width={20}
            height={20}
            className={cn('mx-4', { 'rotate-180': isSubpagesOpened })}
          />
        )}
      </h4>
      {subPages && isSubpagesOpened && (
        <div className="flex flex-col">
          {subPages.map((subPage) => (
            <MobileBoldLinkColumnSubpage key={subPage.name} {...subPage} />
          ))}
        </div>
      )}
    </div>
  );
};
export const MobileMenuBoldLink: React.FC<HeaderRoute> = (headerRoute) => {
  const [isColumnsOpened, setIsColumnsOpened] = useState<boolean>(false);
  const columns = 'columns' in headerRoute && headerRoute.columns;
  const path = 'path' in headerRoute && headerRoute.path;
  return (
    <div className="flex flex-col py-4">
      {columns && (
        <h4
          onClick={() => setIsColumnsOpened((val) => !val)}
          className="text-xl  font-semibold cursor-pointer  flex items-center tracking-[-2%]"
        >
          {headerRoute.name}{' '}
          {columns && (
            <Image
              src="/icons/dropDown.svg"
              alt=""
              width={20}
              height={20}
              className={cn('mx-4', { 'rotate-180': isColumnsOpened })}
            />
          )}
        </h4>
      )}
      {path && !columns && (
        <Link
          className="text-xl font-semibold cursor-pointer active:text-primaryDefault  flex items-center tracking-[-2%]"
          href={path}
        >
          {' '}
          {headerRoute.name}{' '}
        </Link>
      )}
      {columns && isColumnsOpened && (
        <div className="flex flex-col">
          {columns.map((columnArray, colIndex) =>
            columnArray.map((column, itemIndex) => (
              <MobileBoldLinkColumn key={`${colIndex}-${itemIndex}-${column.title || 'no-title'}`} {...column} />
            ))
          )}
        </div>
      )}
    </div>
  );
};

const MobileMenuBoldLinks = () => {
  return (
    <div className="flex flex-col min-w-[300px] w-fit pl-5 gap-2 py-4">
      {headerRoutes.slice(0, 6).map((header) => (
        <MobileMenuBoldLink key={header.name} {...header} />
      ))}
    </div>
  );
};

const MobileMenu: React.FC<{ setIsMenuOpened: React.Dispatch<React.SetStateAction<boolean>> }> = ({
  setIsMenuOpened,
}) => {
  return (
    <div className="flex bg-white max-h-[100vh] overflow-y-scroll min-w-[80vw] py-24 items-center z-40 flex-col gap-1 fixed top-0 right-0">
      <MobileMenuBoldLinks />
      <i
        onClick={() => setIsMenuOpened(false)}
        className="absolute text-3xl font-semibold text-red-500 bi top-3 right-3 bi-x-lg"
      ></i>
    </div>
  );
};

const MobileHeader = () => {
  const [isMenuOpened, setIsMenuOpened] = useState(false);
  const currPathname = usePathname();

  useEffect(() => {
    setIsMenuOpened(false);
  }, [currPathname]);
  return (
    <div className="sticky top-0 z-50 flex justify-between w-full px-3 py-3 bg-white lg:hidden">
      <Link href="/">
        <Image src={appConfig.logoSrcImg} alt="GreenTeam Logo" width={150} height={50} />
      </Link>
      <i className="text-5xl font-bold bi bi-list" onClick={() => setIsMenuOpened((val) => !val)}></i>
      {isMenuOpened && <MobileMenu setIsMenuOpened={setIsMenuOpened} />}
    </div>
  );
};

// the header element
export const Header = () => {
  return (
    <>
      {/* header for desktop view */}
      <DesktopHeader />
      {/* header for mobile */}
      <MobileHeader />
    </>
  );
};
