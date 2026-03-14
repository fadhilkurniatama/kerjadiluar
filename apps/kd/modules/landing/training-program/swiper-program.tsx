import { useEffect, useRef, useState } from 'react';
import { ContentCardTraining } from './constant';
import { Swiper as SwiperType } from 'swiper';
import { ChoiceTrainingCard } from '@kampus-gratis/apps/kd/components/landing-page/card-program';

const SwiperProgram = () => {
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
      <div className="max-w-[1440px] mx-auto sm:flex justify-center items-center lg:w-full relative w-full">
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-y-6 justify-center gap-2 mt-6 items-stretch">
          {ContentCardTraining.map((card, key) => (
            <ChoiceTrainingCard key={key} {...card} />
          ))}
        </div>
      </div>
    </>
  );
};

export default SwiperProgram;
