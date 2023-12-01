'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ContentCardProgram } from './constant';
import { ChoiceProgramCard } from '../../../components/landing-page/card-program';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Swiper as SwiperType } from 'swiper';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

import { Autoplay, Pagination, Navigation } from 'swiper/modules';
import { Button } from '@kampus-gratis/components/atoms';
import Image from 'next/image';
import { FaCircleChevronLeft, FaCircleChevronRight } from 'react-icons/fa6';

const ProgramSection = () => {
  const [screenWidth, setScreenWidth] = useState(1);
  const swiperRef = useRef<SwiperType>();

  useEffect(() => {
    const handleResize = () => {
      const width = window.innerWidth;

      if (width < 640) {
        setScreenWidth(1);
      } else if (width >= 640 && width < 1028) {
        setScreenWidth(2);
      } else if (width >= 1028 && width < 1279) {
        setScreenWidth(3);
      } else {
        setScreenWidth(4);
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
    <section className="lg:flex flex-col pt-20 px-8 w-full max-w-[1440px] mx-auto shadow-lg pb-8 relative">
      <h1 className="text-blue-base font-bold text-[36px] leading-none lg:w-[329px]">
        Program Kami <span className="text-orange-base ">yang tersedia</span>
      </h1>

      <div className="sm:flex justify-center items-center lg:w-full relative w-full">
        <Swiper
          slidesPerView={screenWidth}
          spaceBetween={30}
          autoplay={{
            delay: 7000,
            disableOnInteraction: false,
          }}
          onBeforeInit={(swiper) => {
            swiperRef.current = swiper;
          }}
          modules={[Autoplay]}
          className="flex justify-center gap-3 mt-6 items-center min-h-fit"
        >
          {ContentCardProgram.map((card, key) => (
            <SwiperSlide key={key} className="flex justify-center">
              <ChoiceProgramCard {...card} />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
      {screenWidth < 4 && (
        <div className=" w-full h-full flex items-center justify-end gap-2 z-10">
          <button
            className=" text-tertiary-hz-20 font-bold text-5xl px-4 py-2 hover:opacity-70 bg-white"
            onClick={() => swiperRef.current?.slidePrev()}
          >
            {/* prev symbol */}
            <FaCircleChevronLeft className="text-primary-500" />
          </button>
          {/* <div className=" w-full flex justify-end gap-3 pr-5" id="contact"></div> */}
          <button
            className=" text-tertiary-hz-20 font-bold text-5xl px-4 py-2 hover:opacity-70"
            onClick={() => swiperRef.current?.slideNext()}
          >
            <FaCircleChevronRight className="text-primary-500" />
          </button>
        </div>
      )}
      {/* <div className="flex justify-center">
        <Button
          type="button"
          className="text-white border-2 border-blue-base bg-blue-base py-3 px-4 font-semibold text-sm rounded-lg flex justify-between items-center"
        >
          Selanjutnya{' '}
          <Image
            width={6}
            height={6}
            src="icons/right-arrow-white.svg"
            alt=""
            className="pl-2 w-6"
          />{' '}
        </Button>
      </div> */}
    </section>
  );
};

export default ProgramSection;
