import React, { FC, ReactElement } from 'react';
import { useRecoilValue } from 'recoil';
import { Montserrat } from 'next/font/google';
const montserrat = Montserrat({
  subsets: ['latin'],
  weight: '500',
});

import ImageNull2 from '../../../../assets/icons/ic-data-null2.svg';

import { SummaryTable } from './summaryTable/table';
import { ContentLayouts } from './common/contentLayout';
import { SummaryChart } from './summaryChart/chart';
import { ScoreDetail } from './scoreDetail/module';
import { ShowDetailStatus } from '../../../../recoil/atoms/score-sertificate';
import Image from 'next/image';
import { useGetAllScore } from '../../../../hooks/score-certificate/hook';

const ScoreSection: FC = (): ReactElement => {
  const getDetailStatus = useRecoilValue(ShowDetailStatus);
  const { data } = useGetAllScore();
  // console.log('datascore',data);
  return (
    <>
      {/* {data !== undefined ? ( */}
        <ContentLayouts
          withGrid={!getDetailStatus ? true : false}
          className={`${montserrat.className} ${
            !getDetailStatus
              ? 'grid-cols-1 lg:grid-cols-2 justify-center gap-6'
              : ''
          }  w-full `}
        >
          {!getDetailStatus ? (
            <>
              <SummaryChart />
              <SummaryTable />
            </>
          ) : (
            <ScoreDetail />
          )}
        </ContentLayouts>
      {/* ) : (
        <div className="col-span-12 grid place-content-center">
          <Image src={ImageNull2} alt="image-null2" />
          <p className="text-center text-neutral-900 text-[18px] font-[500] dark:text-white">
            Kamu belum menyelesaikan matakuliah
          </p>
        </div>
      )} */}
    </>
  );
};

export default ScoreSection;
