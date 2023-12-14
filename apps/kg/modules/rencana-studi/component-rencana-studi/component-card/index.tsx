import { cn } from '@nextui-org/react';
import React from 'react';
import { LuBookOpen } from 'react-icons/lu';
import { MdOutlinePeopleOutline } from 'react-icons/md';
import Link from 'next/link';

export interface DataCard {
  id?: string;
  name: string;
  credit: number;
  level: number;
  code: string;
  semester: number;
}

export const CardStudi: React.FC<DataCard> = ({
  id,
  semester,
  code,
  credit,
  level,
  name,
}) => {
  return (
    <Link
      href={`/rencana-studi/detail-rencana-studi/${id}`}
      className={cn(
        `flex flex-col p-5 gap-5 col-span-1 shadow-md rounded-md`,
        semester === 1
          ? 'bg-[#F9FFEA]'
          : semester === 2
          ? 'bg-[#EBF5FF]'
          : semester === 3
          ? 'bg-[#F6F5FF]'
          : semester === 4
          ? 'bg-[#F3FAF7]'
          : semester === 5
          ? 'bg-yellow-100'
          : semester === 6
          ? 'bg-error-100'
          : semester === 7
          ? 'bg-success-100'
          : ''
      )}
    >
      <div
        className={cn(
          'flex justify-between text-white text-sm items-center px-4 py-1',
          semester === 1
            ? 'bg-[#9AC827]'
            : semester === 2
            ? 'bg-[#3F83F8]'
            : semester === 3
            ? 'bg-[#9061F9]'
            : semester === 4
            ? 'bg-[##0E9F6E]'
            : semester === 5
            ? 'bg-yellow-500'
            : semester === 6
            ? 'bg-error-500'
            : semester === 7
            ? 'bg-success-500'
            : ''
        )}
      >
        <div>{code}</div>
        <div>{level === 1 ? 'Dasar' : level === 2 ? 'Menengah' : 'Lanjut'}</div>
      </div>
      <div className="h-24">{name}</div>
      <div className="flex justify-start items-center gap-5">
        <div className="flex justify-center items-center gap-2">
          <LuBookOpen /> <div>{semester}</div>
        </div>
        <div className="flex justify-center items-center gap-2">
          <MdOutlinePeopleOutline />
          <div>{credit}</div>
        </div>
      </div>
    </Link>
  );
};
