'use client';

import React, { FC, useEffect, useState } from 'react';
import { ContentCardFaculty } from './constant';
import { ChoiceFacultyCard } from '../../../components/landing-page/card-faculty';
import Image from 'next/image';
import { useFaculty } from '../../../hooks/study-plan/hook';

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

    // Inisialisasi lebar layar awal
    handleResize();

    // Tambahkan event listener untuk memantau perubahan lebar layar
    window.addEventListener('resize', handleResize);

    // Hapus event listener saat komponen tidak lagi digunakan
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);
  return (
    <section className="lg:flex flex-col gap-y-[20px] px-8 py-5 mx-auto max-w-[1440px]">
      <h1 className="absolute z-40 text-black font-[700] text-[36px]">
        Pilihan Program Studi
      </h1>
      <div className="flex absolute z-0 mt-4">
        <Image
          src="/images/faculty-bg-text.svg"
          alt={'card-landing'}
          width={0}
          height={43}
          loading={'lazy'}
          priority={false}
          className="object-cover"
        />
      </div>

      <p className="mt-16 font-semibold tracking-normal text-xl">
        Tersedia 6 Program Studi Unggulan Kampus Gratis{' '}
      </p>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 md:gap-x-8 grid-rows-1">
        {facultyCard.slice(0, 3).map((card, key) => (
          <ChoiceFacultyCard key={key} {...card} />
        ))}
      </div>
    </section>
  );
};

export default FacultySection;
