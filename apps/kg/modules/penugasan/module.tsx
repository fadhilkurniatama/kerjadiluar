'use client';

import { BreadCrumb } from '@kampus-gratis/components/atoms';
import { BaseLayout } from '../../components';
import React, { FC, ReactElement } from 'react';
import { assignmentBreadCumbs } from './constants';
import { Empty } from './section';

export const AssignmentModule: FC = (): ReactElement => {
  const data = [];

  return (
    <BaseLayout title="Penugasan">
      <BreadCrumb items={assignmentBreadCumbs} bgColor={'bg-white'} />
      {data.length === 0 || undefined ? <Empty /> : <p>ada data</p>}
    </BaseLayout>
  );
};
