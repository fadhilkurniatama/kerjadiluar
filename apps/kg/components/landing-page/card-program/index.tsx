import Image from 'next/image';
import Link from 'next/link';
import { FC, ReactElement } from 'react';
import { FaArrowRight } from 'react-icons/fa';
import { TChoiceProgramCardProps } from './types';

export const ChoiceProgramCard: FC<TChoiceProgramCardProps> = (
  props
): ReactElement => {
  return (
    <div className="flex flex-col shadow-lg w-auto rounded-lg h-auto bg-white my-5 overflow-hidden border border-neutral-200 relative">
      <p className="w-fit text-xs px-2 py-1 text-center rounded-md bg-orange-base text-white absolute top-2 right-2 font-semibold">
        {props.tag}
      </p>
      <Image
        src={props.src}
        alt={'card-landing'}
        width={0}
        height={0}
        priority={false}
        className="w-full h-auto object-cover"
      />
      <div className="flex flex-col">
        <div className="flex flex-col gap-2 p-4">
          <h1 className="text-black font-semibold text-[20px]">
            {props.title}
          </h1>
        </div>
        <Link
          href={props.link}
          className="bg-blue-base py-4 px-4 text-white text-base font-semibold flex justify-between items-center hover:bg-blue-base/90"
        >
          Telusuri Program{' '}
          <FaArrowRight className="text-white text-[20px] ml-2" />
        </Link>
      </div>
    </div>
  );
};
