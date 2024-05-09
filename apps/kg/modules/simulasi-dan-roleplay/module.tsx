import React from 'react';
import { BaseLayout } from '../../components';
import { BreadCrumb } from '@kampus-gratis/components/atoms';
import { SimulasiRoleplayBreadcrumb } from './constant';

export default function SimulasiRoleplayModules() {
  return (
    <BaseLayout>
      <BreadCrumb items={SimulasiRoleplayBreadcrumb} bgColor="bg-grey-100" />
      <div className="bg-grey-100">
        <div className="w-full h-[78vh] max-w-[1440px] mx-auto"></div>
      </div>
    </BaseLayout>
  );
}
