import Image from 'next/image';
import { Autoplay, Pagination } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import { DashboardBanner } from './constant';

export default function BannerSection() {
  return (
    // <div className="bg-white p-7 rounded-md shadow-sm w-full overflow-hidden col-span-2">
    <Swiper
      pagination={{
        clickable: true,
        enabled: true,
      }}
      autoplay={{
        delay: 2500,
        disableOnInteraction: false,
      }}
      loop={true}
      modules={[Pagination, Autoplay]}
      className="relative rounded-md shadow-sm w-full overflow-hidden col-span-2"
    >
      {DashboardBanner.map((banner, index) => (
        <SwiperSlide key={index} className="relative !h-[250px] w-full">
          {/* make image fill to container */}
          <Image
            src={banner}
            layout="fill"
            objectFit="cover"
            alt={`Banner ${index}`}
          />
        </SwiperSlide>
      ))}
    </Swiper>
    // </div>
  );
}
