'use client';

import { FC } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { ChoiceBannerCard } from '../../../components/landing-page/card-banner';
import { ContentCardBanner } from './constant';
// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

import { Autoplay } from 'swiper/modules';

const BannerSection: FC = () => {
  return (
    <section className="flex flex-col py-4 md:py-10 w-full px-8 justify-center">
      <div className="">
        <Swiper
          slidesPerView={1}
          spaceBetween={0}
          centeredSlides={false}
          autoplay={{
            delay: 5000,
            disableOnInteraction: true,
          }}
          rewind={true}
          modules={[Autoplay]}
          className="flex justify-center gap-3 mt-6 items-center min-h-fit"
        >
          {ContentCardBanner.map((card, key) => (
            <SwiperSlide className="" key={key}>
              <ChoiceBannerCard {...card} />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default BannerSection;
