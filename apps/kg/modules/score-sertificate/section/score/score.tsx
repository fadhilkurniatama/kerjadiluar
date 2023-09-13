import React, { FC, ReactElement } from 'react';
import { useRecoilValue } from 'recoil';
import { Montserrat } from 'next/font/google';
const montserrat = Montserrat({
  subsets: ['latin'],
  weight: '500',
});

import { SummaryTable } from './summaryTable/table';
import { ContentLayouts } from './common/contentLayout';
import { SummaryChart } from './summaryChart/chart';
import { ScoreDetail } from './scoreDetail/module';
import { ShowDetailStatus } from '../../../../recoil/atoms/score-sertificate';

const ScoreSection: FC = (): ReactElement => {
  const getDetailStatus = useRecoilValue(ShowDetailStatus);

  return (
    <>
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
    </>
  );
};

export default ScoreSection;
