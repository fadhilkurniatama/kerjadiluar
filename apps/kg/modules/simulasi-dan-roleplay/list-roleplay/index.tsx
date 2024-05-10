'use client';

import { BaseLayout } from '@kampus-gratis/apps/kg/components';
import { BreadCrumb } from '@kampus-gratis/components/atoms';
import React, { Fragment } from 'react';
import {
  RoleplayList,
  RoleplayListBreadcrumb,
  SimulasiList,
  SimulasiRoleplayBreadcrumb,
} from '../constant';
import TabList from '../common/tab-list';

export default function RoleplayListModules() {
  return (
    <BaseLayout>
      <BreadCrumb items={RoleplayListBreadcrumb} bgColor="bg-grey-100" />
      <div className="bg-grey-100">
        <div className="w-full max-w-[1440px] mx-auto min-h-[80vh] space-y-12 px-8 md:px-14 lg:px-16 2xl:px-0 ">
          <h2 className="text-2xl font-bold mt-10">Roleplay</h2>
          <TabList finishedData={RoleplayList} notFinishedData={SimulasiList} />
        </div>
      </div>
    </BaseLayout>
  );
}
