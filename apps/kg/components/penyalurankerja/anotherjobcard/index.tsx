import { DollarIcon } from '../../../modules/penyaluran-kerja/assets/icon/dollar';
import { LocationIcon } from '../../../modules/penyaluran-kerja/assets/icon/location';
import Image, { StaticImageData } from 'next/image';
import { FC, ReactElement } from 'react';

type TAnotherJobItems = {
  position: string;
  company: string;
  company_logo: StaticImageData;
  location: string;
  min_salary: number;
  max_salary: number;
  className: string;
  imgStyle: string;
  imgwidth: number;
  imgheight: number;
  jobtype: string;
};

export const AnotherJobCard: FC<TAnotherJobItems> = ({
  position,
  company,
  company_logo,
  location,
  min_salary,
  max_salary,
  className,
  imgStyle,
  imgwidth,
  imgheight,
  jobtype,
}): ReactElement => {
  return (
    <>
      <div
        className={`${className} flex bg-white shadow-md  auto p-4 flex-row justify-end`}
      >
        {company_logo && (
          <Image
            className={`w-full object-cover ${imgStyle}`}
            src={company_logo}
            alt={company as string}
            width={imgwidth}
            height={imgheight}
          />
        )}
        <div className="flex flex-col">
          <h1>{position}</h1>
          <h1>{company}</h1>
          <h1>
            <LocationIcon />
            {location}
          </h1>
          <h1>
            <DollarIcon /> Rp {min_salary}-{max_salary}
          </h1>
          <h1>{jobtype}</h1>
        </div>
      </div>
    </>
  );
};
