'use client';

import Image from 'next/image';
import Link from 'next/link';
import React, { useEffect, useState } from 'react';
import { FaArrowRightLong } from 'react-icons/fa6';

import { SiGooglemeet } from 'react-icons/si';

import { FaBookReader } from 'react-icons/fa';
import { useGetAllSubject } from '../../../../../hooks/rencana-studi/hooks';
import { TSubject } from '../../../../../types/rencana-studi';
import { LoadingSpinner } from '@kampus-gratis/components/atoms';

const SideSectionDetail = () => {
  const { data, isLoading } = useGetAllSubject();

  const shuffleArray = (array: any) => {
    for (let i = array.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
  };

  const [shuffledData, setShuffledData] = useState([]);

  useEffect(() => {
    if (data?.data) {
      // Shuffle the data and take the first 5 items
      const shuffledItems = shuffleArray([...data.data]).slice(0, 5);
      setShuffledData(shuffledItems);
    }
  }, [data]);

  if (isLoading) {
    return <LoadingSpinner />;
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex justify-between items-center gap-2">
        <h2 className="text-xs lg:text-xl max-md:text-lg font-medium">
          Pelatihan Lainnya
        </h2>
        <Link
          href={'/rencana-studi'}
          className="flex gap-1 max-md:gap-2 lg:gap-3 text-xs lg:text-xl max-md:text-lg items-center text-primary-500"
        >
          {' '}
          <p className="leading-none">Selengkapnya</p>
          <FaArrowRightLong />
        </Link>
      </div>
      <div className="my-3 flex flex-col gap-4">
        {shuffledData
          ?.map((item: TSubject, i: number) => (
            <div key={i}>
              <Link href={`/rencana-studi/detail-rencana-studi/${item.id}`}>
                <div className="flex w-full bg-white rounded-lg shadow-md">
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
                    <div className="w-full lg:p-5 max-md:p-5 p-3">
                      <div className="flex flex-col lg:gap-2 max-md:gap-2 gap-1">
                        <h3 className="lg:text-sm max-md:text-sm text-[8px] font-semibold">
                          {item.name}
                        </h3>
                        <p className="lg:text-sm max-md:text-sm text-[8px] text-gray-500">
                          {item.major_name}
                        </p>
                        <div className="flex gap-5">
                          <span className="flex items-center gap-2 lg:text-sm max-md:text-sm text-[8px]">
                            <SiGooglemeet className="text-primary-600" />
                            <p>{item.total_session} Pert</p>
                          </span>
                          <span className="flex items-center gap-2 lg:text-sm max-md:text-sm text-[8px]">
                            <FaBookReader className="text-green-600" />
                            <p>{item.semester} Sem</p>
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            </div>
          ))
          .slice(0, 5)}
      </div>
    </div>
  );
};

export default SideSectionDetail;
