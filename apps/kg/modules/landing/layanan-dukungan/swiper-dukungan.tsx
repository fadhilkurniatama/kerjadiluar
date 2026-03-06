import { useState } from 'react';
import { ContentCardDukungan } from './constant';
import { ChoiceDukunganCard } from '@kampus-gratis/apps/kg/components/landing-page/card-dukungan';

const SwiperDukungan = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="flex justify-center px-4 sm:px-6 lg:px-12">
      {/* CHANGED: hilangkan gap-x; gunakan gutters (-mx / px) + center */}
      <div className="flex flex-wrap justify-center gap-y-8 -mx-3 mt-8 w-full max-w-screen-xl">
        {' '}
        {/* CHANGED */}
        {ContentCardDukungan.map((card, idx) => (
          <div
            key={idx}
            className="w-full md:w-1/2 lg:w-1/3 px-3" /* CHANGED: gutters + kolom 1/2/3 */
          >
            {/* <ChoiceDukunganCard
              {...card}
              isOpen={openIndex === idx}
              onToggle={() => setOpenIndex((cur) => (cur === idx ? null : idx))}
            /> */}
            <ChoiceDukunganCard {...card} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default SwiperDukungan;
