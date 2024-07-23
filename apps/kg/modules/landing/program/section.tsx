'use client';

import dynamic from 'next/dynamic';
import Link from 'next/link';

const SwiperProgram = dynamic(() => import('./swiper-program'), {
  ssr: false,
});

const ProgramSection = () => {
  return (
    <section className="lg:flex flex-col pt-10 px-8 md:px-16 2xl:px-0 w-full max-w-[1440px] mx-auto pb-8 relative">
      <h1 className="text-blue-base font-bold text-[36px] leading-none">
        Program <span className="text-orange-base">Kampus Gratis</span>
      </h1>
      <SwiperProgram />
      <div className="justify-center flex">
        <Link
          href="/auth/register"
          className="text-white flex justify-center items-center bg-green-600 py-3 px-8 text-lg rounded-lg font-semibold border border-green-200 text-green-50 hover:bg-green-600/80 transition"
        >
          Daftar Kuliah
        </Link>
        <Link
          href="/auth/register"
          className="flex justify-center items-center bg-transparent py-3 px-8 text-lg rounded-lg font-semibold ml-4 border border-neutral-800 hover:bg-neutral-100/10 transition"
        >
          Daftar Bootcamp
        </Link>
      </div>
    </section>
  );
};

export default ProgramSection;
