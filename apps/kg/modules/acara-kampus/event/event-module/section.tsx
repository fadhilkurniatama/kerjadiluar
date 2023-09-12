import { BreadCrumb } from '@kampus-gratis/components/atoms';
import { BaseLayout } from 'apps/kg/components';
import { constantAcaraKampus } from 'apps/kg/utils/constantAcaraKampus';
import { FC, ReactElement } from 'react';
import { EventList } from '../event-list/section';

export const EventModule: FC = (): ReactElement => {
  return (
    <BaseLayout>
      <BreadCrumb items={constantAcaraKampus} />
      <div className="w-full px-6 md:px-8 lg:px-10">
        <EventList />
      </div>
    </BaseLayout>
  );
};
