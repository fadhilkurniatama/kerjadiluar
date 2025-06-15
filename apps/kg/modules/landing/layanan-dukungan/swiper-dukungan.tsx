import { useEffect, useRef, useState } from 'react';
import { Swiper as SwiperType } from 'swiper';
import { ContentCardDukungan } from './constant';
import { ChoiceDukunganCard } from '@kampus-gratis/apps/kg/components/landing-page/card-dukungan';

const SwiperDukungan = () => {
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
    <>
      <div className="flex justify-center px-4 sm:px-6 lg:px-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-y-8 gap-x-6 mt-8 w-full max-w-screen-xl">
          {ContentCardDukungan.map((card, key) => (
            <ChoiceDukunganCard key={key} {...card} />
          ))}
        </div>
      </div>

      {/* <div className="sm:flex justify-center items-center lg:w-full relative w-full">
        <div className="grid grid-cols-1 md:grid-cols-3 xl:grid-cols-3 gap-y-6 gap-x-8 justify-center mt-6 items-stretch">
          {ContentCardDukungan.map((card, key) => (
            <ChoiceDukunganCard key={key} {...card} />
          ))}
        </div>
      </div> */}
    </>
  );
};

export default SwiperDukungan;
