'use client';

import dynamic from 'next/dynamic';

const ProgramSection = () => {
  const SwiperProgram = dynamic(() => import('./swiper-program'), {
    ssr: false,
  });

  return (
    <section className="lg:flex flex-col pt-10 px-8 md:px-16 2xl:px-0 w-full max-w-[1440px] mx-auto pb-8 relative">
      <h1 className="text-blue-base font-bold text-[36px] leading-none">
        Program <span className="text-orange-base">Kampus Gratis</span>
      </h1>

      <SwiperProgram />
    </section>
  );
};

export default ProgramSection;
