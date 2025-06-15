'use client';

import dynamic from 'next/dynamic';
import Link from 'next/link';

const SwiperProgram = dynamic(() => import('./swiper-program'), {
  ssr: false,
});

const JenisPekerjaanSection = () => {
  return (
    <section className="px-6 md:px-14 lg:px-16">
      <div className="w-full max-w-[1440px] relative mx-auto lg:flex flex-col pt-10 pb-8 ">
        <h1 className="text-red-base text-3xl font-bold leading-none text-center">
          Jenis Pekerjaan
        </h1>
        <SwiperProgram />
      </div>
    </section>
  );
};

export default JenisPekerjaanSection;
