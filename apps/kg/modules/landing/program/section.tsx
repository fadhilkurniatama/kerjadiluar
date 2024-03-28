'use client';

import { useEffect, useRef, useState } from 'react';
import { Swiper as SwiperType } from 'swiper';
import { Autoplay } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import { ChoiceProgramCard } from '../../../components/landing-page/card-program';
import { ContentCardProgram } from './constant';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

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

    handleResize();

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <section className="lg:flex flex-col pt-10 px-8 md:px-16 2xl:px-0 w-full max-w-[1440px] mx-auto pb-8 relative">
      <h1 className="text-blue-base font-bold text-[36px] leading-none">
        Program <span className="text-orange-base">Kampus Gratis</span>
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
          className="flex justify-center gap-2 mt-6 items-center min-h-fit"
        >
          {ContentCardProgram.map((card, key) => (
            <SwiperSlide key={key} className="flex justify-center">
              <ChoiceProgramCard {...card} />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
      {screenWidth < 4 && (
        <div className=" w-full h-full flex items-center justify-end z-10">
          <div
            className="font-bold text-3xl p-1 hover:opacity-70 bg-white cursor-pointer"
            onClick={() => swiperRef.current?.slidePrev()}
          >
            <FaCircleChevronLeft className="text-primary-500" />
          </div>
          <div
            className="font-bold text-3xl p-1 hover:opacity-70 bg-white cursor-pointer"
            onClick={() => swiperRef.current?.slideNext()}
          >
            <FaCircleChevronRight className="text-primary-500" />
          </div>
        </div>
      )}
    </section>
  );
};

export default ProgramSection;
