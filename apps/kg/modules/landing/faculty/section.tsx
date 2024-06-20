'use client';

import Image from 'next/image';
import { FC, useEffect, useState } from 'react';
import { ChoiceFacultyCard } from '../../../components/landing-page/card-faculty';
import { ContentCardFaculty } from './constant';

const FacultySection: FC = () => {
  const facultyCard = ContentCardFaculty;

  const [screenWidth, setScreenWidth] = useState(1);

  useEffect(() => {
    const handleResize = () => {
      const width = window.innerWidth;

      if (width < 640) {
        setScreenWidth(1);
      } else if (width >= 640 && width < 1028) {
        setScreenWidth(2);
      } else {
        setScreenWidth(3);
      }
    };

    handleResize();

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);
  return (
    <section className="lg:flex flex-col gap-y-[20px] px-8 md:px-16 py-5 lg:pt-16 mx-auto max-w-[1440px] relative w-full">
      <h1 className="absolute z-40 text-black font-[700] text-[36px]">
        Pilihan Fakultas
      </h1>
      <div className="flex absolute z-0 mt-4">
        <Image
          src="/images/faculty-bg-text.svg"
          alt={'card-landing'}
          width={0}
          height={43}
          loading={'lazy'}
          priority={false}
          className="object-cover w-auto"
        />
      </div>

      <p className="mt-16 font-semibold tracking-normal text-xl">
        Tersedia 3 Fakultas Unggulan Kampus Gratis{' '}
      </p>
      <div className="flex flex-col lg:flex-row gap-y-5 lg:gap-x-5 lg:gap-y-0 justify-between">
        {facultyCard ? (
          facultyCard.map((card, key) => (
            <ChoiceFacultyCard key={key} {...card} />
          ))
        ) : (
          <div className="flex justify-center items-center w-full h-[300px]">
            <p className="text-neutral-500 font-medium text-[14px]">
              Tidak ada fakultas
            </p>
          </div>
        )}
      </div>
    </section>
  );
};

export default FacultySection;
