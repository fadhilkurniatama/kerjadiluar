'use client';

import { BreadCrumb } from '@kampus-gratis/components/atoms';
import { FC, ReactElement } from 'react';
import { BaseLayout } from '../../components';
import { assignmentBreadCumbs } from './constants';
import { ContentSection, Empty } from './section';
import { BannerSection } from './section/banner';
import { useGetAssignment } from '../../hooks/assigment/hook';

export const AssignmentModule: FC = (): ReactElement => {
  const { data } = useGetAssignment();

  return (
    <BaseLayout title="Penugasan">
      <BreadCrumb items={assignmentBreadCumbs} bgColor={'bg-white'} />
      {data?.data?.length === 0 || undefined ? (
        <Empty />
      ) : (
        <section className="bg-neutral-50 pt-2">
          <BannerSection />
          <ContentSection />
        </section>
      )}
    </BaseLayout>
  );
};
