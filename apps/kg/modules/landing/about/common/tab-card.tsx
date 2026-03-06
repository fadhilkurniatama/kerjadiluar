'use client';

import Image from 'next/image';
import { FC } from 'react';
import type { TabItem } from '../landing-about';

interface Props {
  item: TabItem;
  isActive: boolean;
  onClick: () => void;
}

const TabCard: FC<Props> = ({ item, isActive, onClick }) => {
  return (
    <button
      onClick={onClick}
      aria-pressed={isActive}
      className={[
        'w-full rounded-2xl p-4 sm:p-5 transition-all border',
        'shadow-sm hover:shadow-md flex flex-col items-center text-center gap-3 sm:gap-4',
        isActive
          ? 'bg-rose-50 border-rose-200 ring-1 ring-rose-200'
          : 'bg-neutral-50 border-neutral-200',
      ].join(' ')}
    >
      <Image
        src={item.icon}
        alt={item.title}
        width={80}
        height={80}
        className="w-[50%] md:w-[80%] h-auto object-cover"
        priority={isActive}
      />
      <div className={isActive ? 'text-neutral-900' : 'text-neutral-400'}>
        <div className="text-lg sm:text-xl font-bold leading-tight">
          {item.title}
        </div>
        <div
          className={
            isActive
              ? 'text-red-base font-semibold'
              : 'font-semibold opacity-50'
          }
        >
          {item.subtitle}
        </div>
      </div>
    </button>
  );
};

export default TabCard;
