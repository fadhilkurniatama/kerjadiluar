import { FC, ReactElement } from 'react';
import { TChoiceCareerCardProps } from './types';
import Image from 'next/image';
import { IoShieldCheckmark } from 'react-icons/io5';
import { FaBookmark, FaLocationDot, FaRegBookmark } from 'react-icons/fa6';

export const ChoiceCareerCard: FC<TChoiceCareerCardProps> = ({
  title,
  salary,
  companyLogo,
  company,
  location,
  requirements,
  tags,
  postedTime,
}): ReactElement => {
  return (
    <div className="flex flex-col border border-neutral-200 rounded-lg bg-white p-4 w-full h-full shadow-md hover:shadow-lg hover:translate-y-[-10px] transition-all">
      <div className="flex justify-between items-start">
        <h2 className="text-xl font-bold">{title}</h2>
        <p className="text-red-base font-semibold">{salary}</p>
      </div>
      <div className="flex flex-wrap gap-2 mt-2">
        {requirements.map((req, index) => (
          <span
            key={index}
            className="bg-blue-100 text-xs px-2 py-1 rounded font-semibold"
          >
            {req}
          </span>
        ))}
      </div>
      <div className="flex items-center gap-3 mt-4">
        <div className="relative w-20 h-20 rounded-full overflow-hidden shadow-lg">
          <Image
            src={companyLogo}
            alt={`Logo ${company}`}
            fill
            className="object-cover"
          />
        </div>
        <div>
          <p className="flex items-center font-semibold text-sm text-blue-base">
            <IoShieldCheckmark className="w-4 h-4 mr-1 text-red-base" />
            {company}
          </p>
          <p className="flex items-center font-semibold text-sm">
            <FaLocationDot className="w-4 h-4 mr-1 text-crimson-base" />
            {location}
          </p>
        </div>
      </div>
      <hr className="my-4 border-t border-neutral-200" />
      <div className="flex flex-wrap gap-2">
        {tags.map((tag, index) => (
          <span
            key={index}
            className={`text-xs px-2 py-1 rounded ${
              tag === 'HOT'
                ? 'bg-red-base text-white font-bold'
                : 'bg-yellow-base text-red-base font-bold'
            }`}
          >
            {tag}
          </span>
        ))}
        <div className="ml-auto self-center w-5 h-5 cursor-pointer relative group">
          <FaRegBookmark className="absolute text-red-base w-5 h-5 group-hover:hidden" />
          <FaBookmark className="absolute text-red-base w-5 h-5 hidden group-hover:block" />
        </div>
      </div>
      <hr className="my-4 border-t border-neutral-200" />
      <div className="text-sm text-red-base font-semibold">{postedTime}</div>
    </div>
  );
};
