'use client';

import { FC, ReactElement } from 'react';
import { administrationBreadCumbs } from './constant';
import { BreadCrumb } from '../../components/bread-crumb';
import { BaseLayout } from '../../components/layouts/base/section';
import { TitleAdministration } from './title-administration';
import { ContentAdministration } from './content-administration';

export const AdministrationModule: FC = (): ReactElement => {
  return (
    <BaseLayout title="Administrasi">
      <div className=" bg-[#F5F5F5] w-full pb-[249px] ">
        <BreadCrumb items={administrationBreadCumbs} />
        <TitleAdministration />
        <ContentAdministration />
      </div>
    </BaseLayout>
  );
};
