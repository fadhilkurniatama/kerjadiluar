import { Swiper, SwiperSlide } from 'swiper/react';
import { TestimonyCard } from '../../../components/landing-page/card-testimony';
import { ContentCardTestimony } from './constant';

import { useEffect, useState } from 'react';
import { Autoplay, Mousewheel, Navigation } from 'swiper/modules';

const SwiperTestimony = () => {
  const [screenWidth, setScreenWidth] = useState(1);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const handleResize = () => {
      const width = window.innerWidth;
      if (width < 640) {
        setScreenWidth(1);
      } else if (width >= 640 && width < 1024) {
        setScreenWidth(2);
      } else {
        setScreenWidth(3); // tampilkan 3 card di layar besar
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div className=" min-h-[400px] w-full rounded-2xl overflow-visible py-8">
      {/* <Swiper
        direction="horizontal"
        slidesPerView={3}
        spaceBetween={30}
        autoplay={{
          delay: 3500,
          disableOnInteraction: false,
        }}
        loop={true}
        className="px-4"
        modules={[Autoplay]}
      >
        {ContentCardTestimony.map((card, key) => (
          <SwiperSlide key={key}>
            <TestimonyCard {...card} />
          </SwiperSlide>
        ))}
      </Swiper> */}
      <Swiper
        slidesPerView={screenWidth}
        spaceBetween={10}
        centeredSlides={true}
        autoplay={{
          delay: 2500,
          disableOnInteraction: false,
        }}
        navigation={true}
        loop={true}
        onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
        onSwiper={(swiper) => setActiveIndex(swiper.realIndex)}
        modules={[Autoplay, Navigation]}
        className="px-4"
      >
        {ContentCardTestimony.map((card, key) => (
          <SwiperSlide key={key}>
            <div
              className={`flex justify-center transition-all duration-300 overflow-visible ${
                activeIndex === key ? 'scale-100 z-10 ' : 'scale-90 opacity-80'
              }`}
            >
              <div className="w-[280px] sm:w-[300px] md:w-[320px]">
                {/* <TestimonyCard {...card} /> */}
                <TestimonyCard {...card} isActive={activeIndex === key} />
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
      {/* Custom style untuk ubah warna tombol prev & next */}
      <style jsx global>{`
        .swiper-button-prev,
        .swiper-button-next {
          color: #d0104c; /* Ganti warna tombol navigasi di sini */
        }
      `}</style>
    </div>
  );
};

export default SwiperTestimony;
