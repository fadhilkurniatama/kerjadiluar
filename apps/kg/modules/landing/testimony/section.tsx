'use client';

import Image from 'next/image';
import { FC, ReactElement } from 'react';

import dynamic from 'next/dynamic';

const SwiperTestimony = dynamic(() => import('./swiper-testimony'), {
  ssr: false,
});

export const TestimonySection: FC = (): ReactElement => {
  return (
    <section className="bg-[#ffe4e8] px-6 md:px-14 lg:px-16">
      <div className="max-w-[1440px] mx-auto  py-10">
        <div className="text-center mb-10">
          {/* <p className="text-red-500 font-medium">Testimoni Alumni</p> */}
          <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mt-2">
            Cerita Sukses Mereka, Inspirasi untuk Kamu!
          </h1>
          <p className="mt-4 text-gray-700 max-w-2xl mx-auto">
            Pelatihan bukan sekadar belajar, ini adalah awal perjalanan menuju
            karir impian di Jepang. Simak kisah nyata para alumni kami yang
            telah sukses menembus dunia kerja internasional.
          </p>
        </div>
        <SwiperTestimony />
      </div>
    </section>

    // <section className="bg-[#43a7ff] my-5">
    //   <div className="lg:flex overflow-y-hidden h-[580px] lg:h-[544px] max-w-[1440px] mx-auto justify-start px-8 md:px-16 2xl:px-0 items-center relative">
    //     <div className="flex flex-col text-white text-left w-full lg:w-1/2 py-10 z-10">
    //       {/* <p className="text-lg font-semibold tracking-wide z-10">Testimoni</p> */}
    //       <h1 className="text-2xl lg:text-4xl font-bold font-700 py-5 z-10">
    //         Apa kata mahasiswa Kampus Gratis?
    //       </h1>
    //       <p className="text-[16px] z-10">
    //         Kampus Gratis telah mencetak talenta hebat yang berkontribusi untuk
    //         negeri. Mari kita simak pendapat mereka terhadap kami
    //       </p>
    //       <div className="absolute z-0 right-0 -top-32 md:top-40 lg:top-0 g:pt-[250px]">
    //         <Image
    //           src="/images/testimony-fire.png"
    //           width={600}
    //           height={600}
    //           alt={'Banner 1'}
    //           loading="lazy"
    //           className="rounded-tr-lg md:block rounded-br-lg"
    //         />
    //       </div>
    //     </div>
    //     <SwiperTestimony />
    //   </div>
    // </section>
  );
};
