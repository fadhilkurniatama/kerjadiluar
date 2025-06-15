import Image from 'next/image';
import Link from 'next/link';
import { FC, ReactElement } from 'react';
import { FaArrowRight } from 'react-icons/fa';
import { TChoicePekerjaanCardProps } from './types';

export const ChoicePekerjaanCard: FC<TChoicePekerjaanCardProps> = (
  props
): ReactElement => {
  return (
    <div className="flex flex-col shadow-lg w-[250-px] rounded-lg h-auto bg-white my-5 overflow-hidden border border-neutral-200 relative justify-between">
      {/* <p className="w-fit text-xs px-2 py-1 text-center rounded-md bg-orange-base text-white absolute top-2 right-2 font-semibold">
        {props.tag}
      </p> */}
      <div className="flex flex-col">
        <Image
          src={props.src}
          alt={'card-landing'}
          width={0}
          height={0}
          priority={false}
          className="w-full max-h-[250px] object-cover"
        />
        <div className="flex flex-col gap-2 p-4 ">
          <h1 className="text-red-base font-bold text-[16px] md:text-[20px] text-center mb-2">
            {props.title}
          </h1>

          {/* Deskripsi */}
          <ul className="list-disc ml-5 text-[16px]">
            {props.description.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
      <Link
        // href={props.link}
        href=""
        className="bg-red-base py-4 px-4 text-white text-base font-semibold flex items-center justify-center hover:bg-crimson-base hover:border-[#f4899b] text-[12px] text-center transition-all"
      >
        {/* <div className="text-[13px] md:text-[20px]">
          <p>Telusuri Pekerjaan</p>
        </div> */}
        <span>{props.buttonText}</span>
        <FaArrowRight className="text-white ml-2 text-[12px] md:text-[20px]" />
      </Link>
    </div>
  );
};
