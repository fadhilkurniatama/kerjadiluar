'use client';
import type { NextPage } from 'next';
import { ReactElement } from 'react';
import { ErrorBoundary } from 'react-error-boundary';
import { BaseLayout } from '../../../../components';
import { BreadCrumb } from '@kampus-gratis/components/atoms';
import { detailPenyaluranKerja } from '../../../../utils/constantPenyaluranKerja';
import FooterCredit from '../../../../../kg/components/footer/footer-credit/footer-credit';
import { JobDetail } from '../../../../modules/penyaluran-kerja/detail/index';

const StudyPlanPage: NextPage = (): ReactElement => {
  return (
    <ErrorBoundary fallback={<>Error was happenned</>}>
      <BaseLayout>
        <BreadCrumb items={detailPenyaluranKerja} />
        <div className=" bg-neutral-100">
          <JobDetail />
        </div>
        <FooterCredit />
      </BaseLayout>
    </ErrorBoundary>
  );
};

export default StudyPlanPage;
