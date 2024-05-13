import { Tab } from '@headlessui/react';
import EmptyState from '@kampus-gratis/apps/kg/components/empty-state';
import { Fragment } from 'react';
import CardList from './card-list';

export default function TabList({
  href,
  badgeColor,
  badgeText,
  title,
  type,
}: {
  href: string;
  badgeColor: string;
  badgeText: string;
  title: string;
  type?: string;
}) {
  return (
    <Tab.Group>
      <Tab.List
        as={'div'}
        className="flex gap-2 mb-5 font-medium text-neutral-400"
      >
        <Tab as={Fragment}>
          {({ selected }) => (
            <div
              className={`${
                selected
                  ? 'border-b-2 outline-none border-primary-500 text-primary-500'
                  : ''
              } py-2 px-4 cursor-pointer`}
            >
              Daftar
            </div>
          )}
        </Tab>
        <Tab as={Fragment}>
          {({ selected }) => (
            <div
              className={`${
                selected
                  ? 'border-b-2 outline-none border-primary-500 text-primary-500'
                  : ''
              } py-2 px-4 cursor-pointer`}
            >
              Terjadwal
            </div>
          )}
        </Tab>
        <Tab as={Fragment}>
          {({ selected }) => (
            <div
              className={`${
                selected
                  ? 'border-b-2 outline-none border-primary-500 text-primary-500'
                  : ''
              } py-2 px-4 cursor-pointer`}
            >
              Selesai
            </div>
          )}
        </Tab>
      </Tab.List>
      <Tab.Panels>
        <Tab.Panel>
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {Array.from({ length: 6 }).map((_, index) => (
              <CardList
                key={index}
                href={href}
                badgeColor={badgeColor}
                badgeText={badgeText}
                title={title}
                type={type}
              />
            ))}
          </div>
        </Tab.Panel>
        <Tab.Panel>
          <EmptyState text="Anda belum mengambil assesmen apapun!" />
        </Tab.Panel>
        <Tab.Panel>
          <EmptyState text="Anda belum menyelesaikan assesmen apapun!" />
        </Tab.Panel>
      </Tab.Panels>
    </Tab.Group>
  );
}
