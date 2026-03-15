import { Menu, Transition } from '@headlessui/react';
import Link from 'next/link';
import { FC, Fragment, ReactElement } from 'react';
import { RiArrowDownSLine } from 'react-icons/ri';
import { TNavbarMegaMenuProps } from './typed';

export const NavbarMegaMenu: FC<TNavbarMegaMenuProps> = ({
  megaMenuItems,
}): ReactElement => {
  return (
    <div className="self-center flex items-center">
      {megaMenuItems.map((item, index) => {
        // Direct link — no dropdown
        if (item.link && !item.submenus) {
          return (
            <Link
              key={index}
              href={item.link}
              className="hidden xl:inline-block text-base xl:text-sm 2xl:text-base font-semibold text-white px-3 py-2 rounded-lg transition-all duration-300 ease-in-out cursor-pointer hover:text-amber-base"
            >
              {item.name}
            </Link>
          );
        }

        // Dropdown menu
        return (
          <Menu
            as="div"
            key={index}
            className="relative hidden xl:inline-block text-left z-50"
          >
            {({ open }) => (
              <Fragment>
                <Menu.Button
                  as="button"
                  aria-label={`${item.name}-menu`}
                  name={`${item.name}-menu`}
                  className={`text-base xl:text-sm 2xl:text-base font-semibold text-white px-3 py-2 rounded-lg transition-all duration-300 ease-in-out cursor-pointer hover:text-amber-base flex items-center gap-0.5 ${open ? 'text-amber-base' : ''}`}
                >
                  {item.name}
                  <RiArrowDownSLine
                    className={`text-lg transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
                  />
                </Menu.Button>
                <Transition
                  as={Fragment}
                  enter="transition ease-out duration-200"
                  enterFrom="opacity-0 -translate-y-1"
                  enterTo="opacity-100 translate-y-0"
                  leave="transition ease-in duration-150"
                  leaveFrom="opacity-100 translate-y-0"
                  leaveTo="opacity-0 -translate-y-1"
                >
                  <Menu.Items className="absolute -left-4 top-full mt-3 origin-top bg-white shadow-xl rounded-xl overflow-hidden w-[240px] ring-1 ring-black/5">
                    <div className="py-2">
                      {item.submenus?.map((submenu, idx) => (
                        <Menu.Item key={idx}>
                          {({ active }) => (
                            <Link
                              href={submenu.link}
                              className={`flex items-center gap-3 px-4 py-3 text-sm transition-colors duration-150 ${
                                active
                                  ? 'bg-red-50 text-red-600'
                                  : 'text-gray-700'
                              }`}
                            >
                              <div className="w-6 h-6 flex items-center justify-center flex-shrink-0">
                                {submenu.icon}
                              </div>
                              <span className="font-medium">
                                {submenu.name}
                              </span>
                            </Link>
                          )}
                        </Menu.Item>
                      ))}
                    </div>
                  </Menu.Items>
                </Transition>
              </Fragment>
            )}
          </Menu>
        );
      })}
    </div>
  );
};
