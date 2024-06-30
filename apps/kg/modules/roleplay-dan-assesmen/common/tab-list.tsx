import { Tab } from '@headlessui/react';
import { Fragment } from 'react';
import CardImage from './card-image';
import CardList from './card-list';

export default function TabList({
  href,
  badgeColor,
  badgeText,
  title,
  type,
  modal,
  onSubmit,
  text,
}: {
  href: string;
  badgeColor: string;
  badgeText: string;
  title: string;
  type?: string;
  modal: 'register' | 'confirmation';
  onSubmit?: () => void;
  text?: string;
}) {
  return (
    <Tab.Group>
      <Tab.List as={'div'} className="flex mb-8 font-medium text-neutral-400">
        <TabItem>Daftar</TabItem>
        <TabItem>Terjadwal</TabItem>
        <TabItem>Penilaian</TabItem>
        <TabItem>Selesai</TabItem>
      </Tab.List>
      <Tab.Panels>
        <Tab.Panel>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, index) => (
              <CardImage
                key={index}
                href={href}
                badgeColor={badgeColor}
                badgeText={badgeText}
                title={title}
                type={type}
                modal={modal}
                onSubmit={onSubmit}
                text={text}
              />
            ))}
          </div>
        </Tab.Panel>
        <Tab.Panel>
          <div className="space-y-4">
            {Array.from({ length: 6 }).map((_, index) => (
              <CardList
                key={index}
                title="Pengantar Industri Bisnis"
                description="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec euismod, ligula sit amet..."
                asesor="Jordi Alba, M.H., P.Hd.,"
                date="12 Juli 2024"
                link="Lihat Detail Assesmen"
                href="/simulasi-dan-roleplay/roleplay/1"
              />
            ))}
          </div>
        </Tab.Panel>
        <Tab.Panel>
          <div className="space-y-4">
            {Array.from({ length: 6 }).map((_, index) => (
              <CardList
                key={index}
                title="Pengantar Industri Bisnis"
                description="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec euismod, ligula sit amet..."
                asesor="Jordi Alba, M.H., P.Hd.,"
                date="12 Juli 2024"
                link="Lihat Detail Assesmen"
                href="/simulasi-dan-roleplay/roleplay/1"
                badge="Sedang di nilai"
              />
            ))}
          </div>
        </Tab.Panel>
        <Tab.Panel>
          <div className="space-y-4">
            {Array.from({ length: 6 }).map((_, index) => (
              <CardList
                key={index}
                title="Pengantar Industri Bisnis"
                description="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec euismod, ligula sit amet..."
                asesor="Jordi Alba, M.H., P.Hd.,"
                date="12 Juli 2024"
                link="Cetak Laporan Asesmen"
                href="/simulasi-dan-roleplay/roleplay/1"
                badge="Selesai"
              />
            ))}
          </div>
        </Tab.Panel>
      </Tab.Panels>
    </Tab.Group>
  );
}

export function TabItem({ children }: { children: React.ReactNode }) {
  return (
    <Tab as={Fragment}>
      {({ selected }) => (
        <div
          className={`${
            selected
              ? 'border-b-4 outline-none border-primary-500 text-primary-500'
              : ''
          } pb-4 px-16 cursor-pointer border-b text-lg font-medium`}
        >
          {children}
        </div>
      )}
    </Tab>
  );
}
