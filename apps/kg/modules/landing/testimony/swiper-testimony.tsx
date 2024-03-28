import { Swiper, SwiperSlide } from 'swiper/react';
import { TestimonyCard } from '../../../components/landing-page/card-testimony';
import { ContentCardTestimony } from './constant';

import { Autoplay, Mousewheel } from 'swiper/modules';

const SwiperTestimony = () => {
  return (
    <div className="flex flex-col lg:w-1/2 cursor-default z-10">
      <Swiper
        direction={'vertical'}
        slidesPerView={2}
        autoplay={{
          delay: 2500,
          disableOnInteraction: false,
        }}
        mousewheel={true}
        centeredSlides={false}
        modules={[Mousewheel, Autoplay]}
        loop={true}
        className="flex h-screen pb-20 px-4"
      >
        {ContentCardTestimony.map((card, key) => (
          <SwiperSlide key={key}>
            <TestimonyCard {...card} />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default SwiperTestimony;
