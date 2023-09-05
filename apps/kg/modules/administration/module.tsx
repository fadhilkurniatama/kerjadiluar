import { FC, ReactElement } from 'react';
import { administrationBreadCumbs } from './constant';
import { BreadCrumb } from 'apps/kg/components';
import { BaseLayout } from 'apps/kg/components';
import { TitleAdministration } from './title-administration';
import { ContentAdministration } from './content-administration';

export const AdministrationModule: FC = (): ReactElement => {
  return (
    <BaseLayout title="Administrasi">
      <div className=" bg-[#F5F5F5] w-full pb-[249px]">
        <BreadCrumb items={administrationBreadCumbs} />
        <TitleAdministration />
        <ContentAdministration />
      </div>
    </BaseLayout>
  );
};
