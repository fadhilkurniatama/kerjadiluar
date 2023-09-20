'use client';
import type { NextPage } from 'next';
import { ReactElement } from 'react';
import { ErrorBoundary } from 'react-error-boundary';
import { BaseLayout } from 'apps/kg/components';
import { BreadCrumb } from '@kampus-gratis/components/atoms';
import { constantAcaraKampus } from 'apps/kg/utils/constantAcaraKampus';
import { EventDetail } from 'apps/kg/modules/acara-kampus/detail';
import FooterCredit from 'apps/kg/components/footer/footer-credit/footer-credit';

const StudyPlanPage: NextPage = (): ReactElement => {
  return (
    <ErrorBoundary fallback={<>Error was happenned</>}>
      <BaseLayout>
        <BreadCrumb items={constantAcaraKampus} />
        <div className=" bg-neutral-100">
          <EventDetail />
        </div>
        <FooterCredit />
      </BaseLayout>
    </ErrorBoundary>
  );
};

export default StudyPlanPage;
