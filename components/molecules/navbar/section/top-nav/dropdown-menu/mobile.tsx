'use client';

import { Disclosure } from '@headlessui/react';
import { useSession } from 'next-auth/react';
import Image from 'next/image';
import Link from 'next/link';
import { FC, ReactElement } from 'react';
import Avatar from 'react-avatar';
import { AiOutlineClose, AiOutlineMenu } from 'react-icons/ai';
import { RiArrowDownSLine } from 'react-icons/ri';
import { useRecoilState } from 'recoil';
import { MobileNavbarState } from './store';
import { TMobileMenuProps } from './typed';

export const HamburgerIcon: FC = (): ReactElement => {
  const [getMobileNavbar, setMobileNavbar] = useRecoilState(MobileNavbarState);

  return (
    <div className="xl:hidden">
      <button
        name="mobile-menu"
        id="mobile-menu"
        aria-label="mobile-menu"
        className="flex flex-col bg-neutral-100  h-9 w-9  p-2 rounded-md justify-center items-center group xl:hidden"
        onClick={() => setMobileNavbar(!getMobileNavbar)}
      >
        <AiOutlineMenu className="text-xl " />
      </button>
    </div>
  );
};

export const NavbarMobileMenu: FC<TMobileMenuProps> = ({
  items,
  mobileitems,
  userData,
  button,
  logo,
}): ReactElement => {
  const [getMobileNavbar, setMobileNavbar] = useRecoilState(MobileNavbarState);

  const { data: session } = useSession();

  return (
    <div
      className={`${
        getMobileNavbar ? 'visible' : 'invisible'
      } px-4 py-4 absolute top-0 left-0 xl:hidden right-0 bg-white shadow-md border-b-2 border-neutral-300 z-50`}
      style={{ maxHeight: '100vh', overflowY: 'auto' }}
    >
      <section className="w-full flex justify-between pr-4 py-1.5 mb-4 pl-1">
        <Image
          src="/images/logo-kerjadiluar-footer.png"
          alt="platform-logo"
          loading="eager"
          width={40}
          height={45}
          className="w-auto h-6 md:h-8 lg:h-9"
          quality={75}
          priority
        />
        <AiOutlineClose
          className="text-neutral-base font-bold text-xl cursor-pointer"
          onClick={() => setMobileNavbar(!getMobileNavbar)}
        />
      </section>
      {session ? (
        <section className="w-full pb-4 mb-4 px-1  flex items-center gap-3 border-b-[1px] border-neutral-200">
          {userData?.avatar ? (
            <Image
              src={userData.avatar || '/profile-avatar-example.svg'}
              alt={'user avatar'}
              width={36}
              height={36}
              className="bg-white  flex text-neutral-600 items-center justify-center font-[700] w-9 h-9 object-cover bg-center rounded-md"
            />
          ) : (
            <Avatar
              name={userData?.full_name}
              color="#F26800"
              className=" w-[36px] rounded-md h-[36px]"
              size="36"
            />
          )}

          <section>
            <h1 className="text-sm font-semibold text-neutral-900 ">
              {userData?.full_name}
            </h1>
            <p className="text-xs text-neutral-500 ">{userData?.email}</p>
          </section>
        </section>
      ) : null}
      <section className="border-neutral-200 pb-2 flex flex-col gap-y-1">
        {mobileitems.map((item, index) => {
          // Direct link — no submenus
          if (item.link && !item.submenus) {
            return (
              <Link
                key={index}
                href={item.link}
                onClick={() => setMobileNavbar(false)}
                className="flex w-full bg-transparent p-2 text-left text-sm md:text-base text-black border-b font-bold hover:bg-gray-50 rounded-md"
              >
                {item.name}
              </Link>
            );
          }

          // Dropdown with submenus
          return (
            <div key={index}>
              <Disclosure>
                {({ open }) => (
                  <>
                    <Disclosure.Button className="flex w-full justify-between bg-transparent p-2 text-left text-sm md:text-base text-black border-b font-bold hover:bg-gray-50 rounded-md">
                      <span>{item.name}</span>
                      <RiArrowDownSLine
                        className={`${
                          open ? 'rotate-180 transform' : ''
                        } h-5 w-5 text-black transition-transform`}
                      />
                    </Disclosure.Button>
                    <Disclosure.Panel className="px-2 pb-2 pt-1">
                      {item.submenus?.map((submenu, idx) => (
                        <Link
                          key={idx}
                          href={submenu.link}
                          onClick={() => setMobileNavbar(false)}
                          className="flex items-center gap-2 p-2.5 text-sm text-gray-700 hover:bg-red-50 hover:text-red-600 rounded-md transition-colors"
                        >
                          <span className="w-5 h-5 flex-shrink-0">
                            {submenu.icon}
                          </span>
                          <span className="font-medium">{submenu.name}</span>
                        </Link>
                      ))}
                    </Disclosure.Panel>
                  </>
                )}
              </Disclosure>
            </div>
          );
        })}
      </section>

      {session ? (
        <section className="px-1 py-2">
          {items.map(({ icon, name, onClick }, index) => (
            <div key={index} className={'flex gap-3 items-center  py-3 '}>
              {icon}
              <button
                type="submit"
                onClick={() => {
                  onClick();
                  setMobileNavbar(!getMobileNavbar);
                }}
              >
                <h1 className="text-[#171717]  group:hover:text-neutral-100 text-sm text-center">
                  {name}
                </h1>
              </button>
            </div>
          ))}
        </section>
      ) : (
        <section className="flex gap-x-2 py-4 px-1 justify-between flex-wrap">
          {button}
        </section>
      )}
    </div>
  );
};
