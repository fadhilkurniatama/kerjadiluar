import { FC, ReactElement } from 'react';
import { IcRightArrow } from '../assets/ic-arrowright';
import { SelfInformation } from './informasidiri';
import { JobInformation } from './informasipekerjaan';
import { Filing } from './pemberkasan';

export const LihatBerkasModule: FC = (): ReactElement => {
  return (
    <>
      <div className="flex flex-col justify-center place-items-center py-5 gap-10">
        <div className="flex space-x-5 place-items-center w-full bg-primary-500 px-5 rounded py-2 text-white">
          <IcRightArrow />
          <p>Informasi Diri</p>
        </div>
        <SelfInformation />
        <div className="flex space-x-5 place-items-center w-full bg-primary-500 px-5 rounded py-2 text-white">
          <IcRightArrow />
          <p>Informasi Pekerjaan</p>
        </div>
        <JobInformation />
        <div className="flex space-x-5 place-items-center w-full bg-primary-500 px-5 rounded py-2 text-white">
          <IcRightArrow />
          <p>Informasi Pekerjaan</p>
        </div>
        <Filing />
      </div>
    </>
  );
};
