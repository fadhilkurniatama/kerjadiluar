'use client';

import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { FC, useEffect, useState } from 'react';
import { ChoiceFacultyCard } from '../../../components/landing-page/card-faculty';
import { ContentCardFaculty } from './constant';
import Link from 'next/link';

const FacultySection: FC = () => {
  const facultyCard = ContentCardFaculty;
  const router = useRouter();

  const [screenWidth, setScreenWidth] = useState(1);
  const [selectedLang, setSelectedLang] = useState<'jepang' | 'korea'>(
    'jepang'
  );

  const facultyContent = ContentCardFaculty[selectedLang];
  const facultyCards = facultyContent.cards;
  const mainDescription = facultyContent.descriptionMain;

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
    <section className="px-6 md:px-14 lg:px-16 bg-[#FFCCD5]">
      <div className="w-full max-w-[1440px] mx-auto py-10">
        <h1 className="font-bold text-3xl text-red-base text-center uppercase mb-5">
          Sertifikasi Bahasa Asing
        </h1>
        <p className="text-black font-bold md:text-3xl mb-5 text-center">
          Menyiapkan Kamu Agar Lulus Persyaratan Kerjadiluar
        </p>

        {/* Pilihan Bahasa */}
        <div className="flex gap-2 justify-center mb-4">
          <button
            onClick={() => setSelectedLang('jepang')}
            className={`rounded-3xl px-6 py-2 text-white font-semibold ${
              selectedLang === 'jepang'
                ? 'bg-red-base'
                : 'bg-neutral-300 text-black'
            }`}
          >
            Bahasa Jepang
          </button>
          {/* <button
              onClick={() => setSelectedLang('korea')}
              className={`rounded-md px-6 py-2 text-white border-2 ${
                selectedLang === 'korea'
                  ? 'bg-red-base'
                  : 'bg-neutral-300 text-black'
              }`}
            >
              Bahasa Korea
            </button> */}
        </div>

        {/* Deskripsi Dinamis */}
        <p className="max-w-[1150px] mx-auto text-black pt-4 mb-8 text-xl text-center font-medium">
          {mainDescription}
        </p>

        {/* Card List */}
        <div className="flex flex-wrap justify-center gap-5 items-stretch">
          {facultyCards?.length ? (
            facultyCards.map((card, key) => (
              <div key={key} className="w-full md:w-[350px] flex">
                <div className="flex flex-col w-full h-full">
                  <ChoiceFacultyCard {...card} />
                </div>
              </div>
            ))
          ) : (
            <div className="text-center w-full text-neutral-500">
              Tidak ada program yang tersedia.
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default FacultySection;
