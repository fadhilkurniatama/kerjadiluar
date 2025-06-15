import Image from 'next/image';
import { FC, ReactElement } from 'react';
import { TChoiceTestimonyCardProps } from './types';
// Import Swiper React components

export const TestimonyCard: FC<TChoiceTestimonyCardProps> = (
  props
): ReactElement => {
  return (
    <div
      className={`flex flex-col w-full rounded-xl shadow-md transition-all duration-300 ${
        props.isActive
          ? 'bg-[#F6F7EA] border-2 border-red-base'
          : 'bg-[#FFCCD5]'
      }`}
    >
      <div className="flex flex-col p-6 gap-4 items-center text-center">
        <Image
          src={props.src}
          alt="card-testimony"
          width={70}
          height={70}
          className="rounded-full bg-white border-2 border-white"
        />
        <div>
          <p className="text-[18px] font-semibold">{props.name}</p>
          <p className="text-[#737373] font-semibold">{props.country}</p>
          <p className="text-[#737373] font-semibold">{props.job}</p>
        </div>
        <hr className="border-t border-neutral-600 mt-2 w-full" />

        <p className="text-[14px] text-black italic">"{props.desc}"</p>
      </div>
      {/* <div className="h-[10px] bg-white w-full" /> */}
    </div>

    // <div className="flex flex-col bg-pink-100 w-[320px] h-[360px] rounded-lg shadow-md overflow-hidden justify-between">
    //   <div className="flex flex-col p-6 gap-4 items-center text-center">
    //     <Image
    //       src={props.src}
    //       alt="card-testimony"
    //       width={70}
    //       height={70}
    //       className="rounded-full bg-white border-2 border-white"
    //     />
    //     <div>
    //       <p className="text-[18px] font-semibold">{props.name}</p>
    //       <p className="text-neutral-600 text-sm">{props.country}</p>
    //       <p className="text-neutral-500 text-sm">{props.job}</p>
    //     </div>
    //     <p className="text-[14px] text-red-600 italic line-clamp-6">
    //       "{props.desc}"
    //     </p>
    //   </div>
    //   <div className="h-[10px] bg-white w-full" />
    // </div>
  );
};
