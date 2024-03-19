import Image from 'next/image';
import { Autoplay, Pagination } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';

export default function BannerSection() {
  return (
    <div className="bg-white p-7 rounded-md shadow-sm w-full overflow-hidden col-span-2">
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
        className="mySwiper relative"
        wrapperClass=" pt-5"
      >
        <SwiperSlide>
          <Image
            src="/images/banner/1.png"
            alt="banner"
            width={300}
            height={200}
          />
        </SwiperSlide>
        <SwiperSlide>
          <Image
            src="/images/banner/1.png"
            alt="banner"
            width={300}
            height={200}
          />
        </SwiperSlide>
      </Swiper>
    </div>
  );
}
