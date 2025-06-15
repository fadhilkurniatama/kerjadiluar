import Image from 'next/image';
import Link from 'next/link';
import { FC, ReactElement } from 'react';
import { FaArrowRight } from 'react-icons/fa';
import { TChoiceProgramCardProps } from './types';

export const ChoiceProgramCard: FC<TChoiceProgramCardProps> = (
  props
): ReactElement => {
  return (
    <div className="flex flex-col shadow-lg w-auto rounded-lg h-auto bg-white my-5 overflow-hidden border border-neutral-200 relative justify-between">
      <p className="w-fit text-xs px-2 py-1 text-center rounded-md bg-orange-base text-white absolute top-2 right-2 font-semibold">
        {props.tag}
      </p>
      <div className="flex flex-col">
        <Image
          src={props.src}
          alt={'card-landing'}
          width={0}
          height={0}
          priority={false}
          className="w-full h-auto object-cover"
        />
        <div className="flex flex-col gap-2 p-4">
          <h1 className="text-black font-semibold text-[15px] md:text-[20px]">
            {props.title}
          </h1>
        </div>
      </div>
      <Link
        href={props.link}
        className="bg-[#43a7ff] py-4 px-4 text-white text-base font-semibold flex justify-between items-center hover:bg-blue-base/90 text-[12px]"
      >
        <div className="text-[13px] md:text-[20px]">
          <p>Telusuri Program</p>
        </div>
        <FaArrowRight className="text-white ml-2 text-[12px] md:text-[20px]" />
      </Link>
    </div>
  );
};
