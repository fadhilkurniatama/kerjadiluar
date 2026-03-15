import { FC, ReactElement } from 'react';
import { TChoicePaketCardProps } from './types';
import Link from 'next/link';
import { FaCircleCheck } from 'react-icons/fa6';

export const ChoicePaketCard: FC<TChoicePaketCardProps> = (
  props
): ReactElement => {
  return (
    <div className="group flex flex-col justify-between h-full rounded-xl overflow-hidden shadow-lg bg-white hover:bg-red-base hover:translate-y-[-10px] transition-all">
      <div className="flex flex-col gap-4 p-6">
        <h1 className="text-red-base font-bold text-[14px] md:text-[18px] group-hover:text-white">
          {props.title}
        </h1>
        <p className="text-[14px] text-black text-justify group-hover:text-white font-medium">
          {props.description}
        </p>
        <p className="text-[14px] text-black text-justify group-hover:text-white font-medium">
          {props.quote}
        </p>
        <hr className="border-t border-red-base mt-2 group-hover:border-white" />
        <ul className="flex flex-col gap-y-3 mt-2 font-semibold">
          {props.benefits.map((benefit, idx) => (
            <li
              key={idx}
              className="flex items-center gap-3 text-[14px] text-black group-hover:text-white"
            >
              <FaCircleCheck className="text-red-base group-hover:text-white w-6 h-6 shrink-0" />
              <span>{benefit}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="mt-auto p-6">
        <Link
          href={props.src}
          className="mt-6 w-full py-3 px-4 text-[14px] font-semibold flex items-center justify-center rounded-md transition-all
            bg-red-base text-white
            group-hover:bg-white group-hover:text-red-base"
        >
          <span>{props.buttonText}</span>
        </Link>
      </div>
    </div>
  );
};
