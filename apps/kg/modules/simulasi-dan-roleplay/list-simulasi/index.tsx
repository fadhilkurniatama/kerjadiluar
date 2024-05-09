'use client';

import { BaseLayout } from '@kampus-gratis/apps/kg/components';
import { BreadCrumb } from '@kampus-gratis/components/atoms';
import React, { Fragment } from 'react';
import {
  RoleplayList,
  SimulasiList,
  SimulasiRoleplayBreadcrumb,
} from '../constant';
import { Tab } from '@headlessui/react';
import TabList from '../common/tab-list';

export default function SimulationListModules() {
  return (
    <BaseLayout>
      <BreadCrumb items={SimulasiRoleplayBreadcrumb} bgColor="bg-grey-100" />
      <div className="bg-grey-100">
        <div className="w-full max-w-[1440px] mx-auto min-h-[80vh] space-y-12 px-8 md:px-14 lg:px-16 2xl:px-0 ">
          <h2 className="text-2xl font-bold mt-10">Simulasi</h2>
          <TabList finishedData={SimulasiList} notFinishedData={RoleplayList} />
        </div>
      </div>
    </BaseLayout>
  );
}
