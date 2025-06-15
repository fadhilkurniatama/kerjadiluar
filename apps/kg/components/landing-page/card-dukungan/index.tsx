import { FC, ReactElement } from 'react';
import { TChoiceDukunganCardProps } from './types';
import Image from 'next/image';
import Link from 'next/link';
import { FaArrowRight } from 'react-icons/fa';
import { FileText } from 'lucide-react';

export const ChoiceDukunganCard: FC<TChoiceDukunganCardProps> = (
  props
): ReactElement => {
  return (
    <div className="flex flex-col justify-between h-full rounded-lg shadow-md border-neutral-200 bg-white overflow-hidden">
      <div className="flex flex-col gap-4 p-6">
        <div className="flex items-center gap-2">
          <FileText size={40} className="text-primary" />
          <h1 className="text-red-base font-bold text-[16px]">{props.title}</h1>
        </div>
        <hr className="border-t border-neutral-600 mt-5" />

        {/* List poin deskripsi */}
        <ul className="list-disc ml-5 text-[16px] text-black space-y-1">
          {props.description.map((desc, idx) => (
            <li key={idx}>{desc}</li>
          ))}
        </ul>

        <p className="italic text-sm text-bold">{props.quote}</p>
      </div>
      <Link
        // href={props.link}
        href=""
        className="bg-red-base py-4 px-4 text-white text-base font-semibold flex items-center justify-center hover:bg-crimson-base hover:border-[#f4899b] text-[12px] text-center transition-all"
      >
        <span>{props.buttonText}</span>
        <FaArrowRight className="text-white ml-2 text-[12px] md:text-[20px]" />
      </Link>
    </div>
  );
};
