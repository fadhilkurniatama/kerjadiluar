'use client';

import { FC, ReactElement } from 'react';
import NextImage from 'next/image';
import { TNavbarProps } from '../../types';
import { useSession } from 'next-auth/react';
import Link from 'next/link';
import {
  HamburgerIcon,
  NavMenuDropDown,
  NavbarFeatureMenu,
  NavbarMobileMenu,
  NavbarNotification,
  NavbarUserMenu,
} from './dropdown-menu';
import { useRouter, usePathname } from 'next/navigation';
import { SearchInput } from '@kampus-gratis/components/atoms';
import { useRecoilState } from 'recoil';
import { navSearchKeyword } from './store';

export const TopNav: FC<TNavbarProps> = ({
  logo,
  logoStyle,
  button,
  userData,
  withSearch,
  topNavLinks,
  mobileMenuItems,
  ...props
}): ReactElement => {
  const router = useRouter();
  const pathname = usePathname();
  const { data: session } = useSession();

  const [getSearchingKeyword, setSearchingKeyword] =
    useRecoilState(navSearchKeyword);

  return (
    <header className="flex w-full justify-between bg-white">
      <div className="flex gap-2 md:gap-4 items-center">
        <Link href={'/'} className="flex items-center">
          <NextImage
            src={logo}
            alt="platform-logo"
            loading="eager"
            width={40}
            height={45}
            className={`${logoStyle} w-auto h-2 md:h-8 lg:h-9`}
            quality={75}
            priority
          />
        </Link>
        {/* <div className="pl-8">
          <ul className="hidden lg:flex gap-x-6 text-[#545559] font-[500]">
            <li>
              <Link href={"#"}>Beranda</Link>
            </li>
            <li>Tentang</li>
            <li>Program</li>
            <li>Layanan</li>
          </ul>
        </div> */}
        {session && props?.bottomNavRules?.includes(pathname) && (
          <NavMenuDropDown
            bottomNavItems={props.bottomNavItems}
            bottomNavItemStyle={props.bottomNavItemStyle}
          />
        )}
      </div>

      <div className="flex gap-2 md:gap-3 lg:gap-4 items-center ">
        {topNavLinks?.length !== 0 ? (
          <div className="gap-4 hidden lg:flex mr-2  w-full">
            {topNavLinks?.map((item) => {
              return (
                <Link href={item.href} key={item.href}>
                  <p className="text-sm text-neutral-900  hover:text-version3-500 ease-in-out duration-300 cursor-pointer hover:underline hover:underline-offset-4">
                    {item.name}
                  </p>
                </Link>
              );
            })}
          </div>
        ) : null}
        {/* {withSearch ? (
          <SearchInput
            value={getSearchingKeyword}
            onChange={(e) => {
              setSearchingKeyword(e.target.value);
            }}
          />
        ) : null} */}
        <NavbarFeatureMenu features={props.features} />
        {session ? (
          <>
            {/* <NavbarNotification /> */}
            <NavbarUserMenu
              userData={{
                full_name: userData?.full_name,
                email: userData?.email,
                avatar: userData?.avatar,
              }}
              {...props}
            />
          </>
        ) : (
          <section className="lg:inline-block hidden">{button}</section>
        )}

        <HamburgerIcon />
      </div>
      <NavbarMobileMenu
        mobileitems={mobileMenuItems}
        userData={{
          full_name: userData?.full_name,
          email: userData?.email,
          avatar: userData?.avatar,
        }}
        button={button}
        logo={logo}
        {...props}
      />
    </header>
  );
};
