'use client';

import dynamic from 'next/dynamic';
import Image from 'next/image';
import Link from 'next/link';

const SwiperProgram = dynamic(() => import('./swiper-program'), {
  ssr: false,
});

const TrainingProgramSection = () => {
  return (
    <section className="px-6 md:px-14 lg:px-16 pb-10">
      <div className="text-center mb-6 space-y-4">
        <div className="relative mb-14">
          <h1 className="mt-16 text-3xl text-black font-bold leading-none text-center uppercase">
            Program Pelatihan & Pengembangan Kompetensi Kerja
          </h1>
          <Image
            width={100}
            height={100}
            src="/images/kerjadiluar/landingPage/training-program/training-program-title-wave.svg"
            alt="training-program-title-wave"
            className="absolute z-5 w-full h-full object-fit"
            priority={true}
          />
        </div>
        <p className="text-[18px] md:text-[20px] leading-relaxed font-bold text-red-base max-w-[1200px] mx-auto">
          Biar kamu nggak cuma siap secara skill, tapi juga mental dan attitude,
          kami siapin program pelatihan yang bantu kamu belajar bahasa, etika
          kerja, bikin CV, sampai magang langsung ke dunia kerja.
        </p>
      </div>
      <SwiperProgram />
      <div className="justify-center flex mt-5">
        <Link
          href="/pelatihan"
          className="max-w-xl text-white flex justify-center items-center bg-red-base py-3 px-8 text-lg rounded-lg font-semibold border hover:opacity-90 transition-all"
        >
          Lihat Selengkapnya
        </Link>
      </div>
    </section>
  );
};

export default TrainingProgramSection;
