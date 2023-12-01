import Image from 'next/image';
import { TSubject } from '../../../types/rencana-studi';
import React, { FC } from 'react';
import Link from 'next/link';
import { BsBookHalf } from 'react-icons/bs';
import { MdStickyNote2 } from 'react-icons/md';
import { MdAvTimer } from 'react-icons/md';
import { Button } from '@kampus-gratis/components/atoms';

export const StudiCard: FC<{ subject: TSubject }> = ({ subject }) => {
  return (
    <div className="max-w-sm bg-white border border-gray-200 rounded-xl shadow-lg  flex flex-col justify-between">
      <div className="w-full p-4 relative">
        <Image
          src={subject.thumbnail}
          alt=""
          width={0}
          height={0}
          sizes="100vh"
          style={{
            width: 'auto',
            minWidth: '100%',
            height: '150px',
            objectFit: 'cover',
          }}
          className="rounded-lg"
        />
        <div className="absolute top-6 right-6 bg-red-900 text-white px-2 py-1 text-[10px] rounded-md">
          <span>
            Tingkat Kesulitan:
            {subject.level === 1
              ? ' Dasar'
              : subject.level === 2
              ? ' Menengah'
              : ' Lanjutan'}
          </span>
        </div>
      </div>

      <div className=" pt-0 p-4 h-full flex flex-col justify-between">
        <div>
          <div>
            <span className="text-gray-400 text-sm font-medium">
              {subject.code}
            </span>
          </div>

          {/* <span className="border border-gray-400 text-xs font-medium me-2 px-2.5 py-0.5 rounded-md w-fit">
            Semester {subject.semester}
          </span> */}

          <h5 className="my-2 text-lg font-bold tracking-tight text-gray-900">
            {subject.name}
          </h5>
          <div className="flex justify-between items-center text-sm">
            <div className="flex items-center gap-1">
              <BsBookHalf className="text-blue-500" />
              Semester {subject.semester}
            </div>
            <div className="flex items-center gap-1">
              <MdStickyNote2 className="text-green-500" />
              {subject.credit} SKS
            </div>
            <div className="flex items-center gap-1">
              <MdAvTimer className="text-red-400" />0 Modul
            </div>
          </div>
        </div>

        <div className="pt-4 flex gap-2 justify-between">
          <Link
            href={`/rencana-studi/detail-rencana-studi/${subject.id}`}
            className="inline-flex justify-center items-center w-full px-3 py-2 text-sm font-medium text-center text-primary-500 border-2 border-primary-500 rounded-lg hover:bg-gray-100 focus:ring-4 focus:outline-none focus:ring-blue-300 "
          >
            Detail
          </Link>
          <button
            type="button"
            className="inline-flex justify-center items-center w-full px-3 py-2 text-sm font-medium text-center text-white bg-primary-500 rounded-lg hover:bg-primary-600 focus:ring-4 focus:outline-none focus:ring-blue-300"
            // onClick={() => setFilterOpen(!filterOpen)}
          >
            Ambil
          </button>
        </div>
      </div>
    </div>
  );
};
