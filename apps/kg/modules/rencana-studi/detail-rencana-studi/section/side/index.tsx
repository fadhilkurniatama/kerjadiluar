'use client';

import Image from 'next/image';
import Link from 'next/link';
import React from 'react';
import { FaArrowRightLong } from 'react-icons/fa6';

import { SiGooglemeet } from 'react-icons/si';

import { FaBookReader } from 'react-icons/fa';
import { useGetAllSubject } from '../../../../../hooks/rencana-studi/hooks';
import { TSubject } from '../../../../../types/rencana-studi';

const SideSectionDetail = () => {
  const { data } = useGetAllSubject();

  return (
    <div className="flex flex-col gap-4">
      <div className="flex justify-between items-center gap-2">
        <h2 className="text-xl font-medium">Pelatihan Lainnya</h2>
        <Link
          href={'/rencana-studi'}
          className="flex gap-3 items-center text-primary-500"
        >
          {' '}
          <p className="leading-none">Selengkapnya</p>
          <FaArrowRightLong />
        </Link>
      </div>
      <div className="my-3 flex flex-col gap-4">
        {data?.data
          ?.map((item: TSubject, i: number) => (
            <div className="flex w-full bg-white rounded-lg shadow-md" key={i}>
              <div className="w-1/3">
                <Image
                  src={item.thumbnail}
                  alt="matakuliah"
                  width={1000}
                  height={1000}
                  className="object-cover h-full w-full rounded-tl-lg rounded-bl-lg"
                />
              </div>
              <div className="w-2/3">
                <div className="w-full p-5">
                  <div className="flex flex-col gap-2">
                    <h3 className="text-sm font-semibold">{item.name}</h3>
                    <p className="text-sm text-gray-500">{item.major_name}</p>
                    <div className="flex gap-5">
                      <span className="flex items-center gap-2 text-xs">
                        <SiGooglemeet className="text-primary-600" />
                        <p>{item.total_session} Pert</p>
                      </span>
                      <span className="flex items-center gap-2 text-xs">
                        <FaBookReader className="text-green-600" />
                        <p>{item.semester} Sem</p>
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))
          .slice(0, 5)}
      </div>
    </div>
  );
};

export default SideSectionDetail;
