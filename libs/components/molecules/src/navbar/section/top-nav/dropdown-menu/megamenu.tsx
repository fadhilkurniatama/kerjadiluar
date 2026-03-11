import { Menu, Transition } from '@headlessui/react';
import Link from 'next/link';
import { FC, ReactElement, useState } from 'react';
import { RiArrowDownSLine } from 'react-icons/ri';
import { TNavbarMegaMenuProps } from './typed';

export const NavbarMegaMenu: FC<TNavbarMegaMenuProps> = ({
  megaMenuItems,
}): ReactElement => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <div className="self-center">
      {megaMenuItems.map((item, index) => (
        <Menu
          as="div"
          key={index}
          className={'relative hidden xl:inline-block text-left z-50 left-0 '}
        >
          <div className="flex flex-row gap-10 items-center">
            <Menu.Button
              key={index}
              as="button"
              aria-label="feature-menu"
              name="feature-menu"
              onClick={() => setActiveIndex(index)}
              id="feature-menu"
              className="text-base xl:text-sm 2xl:text-base font-semibold text-white px-3 py-2 rounded-lg transition-all duration-300 ease-in-out cursor-pointer hover:text-amber-base"
            >
              {item.name}
              {/* <RiArrowDownSLine className="inline-block ms-1" /> */}
            </Menu.Button>
          </div>
          <Transition
            as="div"
            enter="transition ease-out duration-100"
            enterFrom="opacity-0 scale-95"
            enterTo="opacity-100 scale-100"
            leave="transition ease-in duration-75"
            leaveFrom="opacity-100 scale-100"
            leaveTo="opacity-0 scale-95"
          >
            {activeIndex !== null && megaMenuItems[activeIndex]?.submenus && (
              <Menu.Items className="absolute -left-16 top-12 origin-top-right bg-white shadow-md rounded-md overflow-hidden h-auto w-[240px] md:w-[500px] border-s-8 border-red-500">
                <div className="grid grid-cols-2 text-start justify-start items-center">
                  {megaMenuItems[activeIndex].submenus.map((submenu, idx) => (
                    <Link href={submenu.link && submenu.link} key={idx}>
                      <Menu.Item
                        as="a"
                        className={`
                        flex flex-col gap-2 rounded-md p-2 mx-4 my-2 transition-all duration-300 ease-in-out
                        ${
                          submenu.link
                            ? 'hover:bg-neutral-200 cursor-pointer '
                            : 'cursor-default'
                        }
                        `}
                      >
                        <div className="flex flex-row gap-2 items-center">
                          <div>{submenu.icon}</div>
                          <h1
                            className={`
                          text-sm font-bold
                          ${
                            submenu.link
                              ? 'text-neutral-900'
                              : 'text-neutral-300'
                          }
                          `}
                          >
                            {submenu.name}
                          </h1>
                        </div>
                      </Menu.Item>
                    </Link>
                  ))}
                </div>
              </Menu.Items>
            )}
          </Transition>
        </Menu>
      ))}
      {/* <Link
        href="/donasi"
        className="text-base font-semibold text-primary-500 px-4 py-2 rounded-lg transition-all duration-300 ease-in-out cursor-pointer hover:bg-neutral-100 hidden xl:inline-block"
      >
        Donasi
      </Link> */}
    </div>
  );
};
