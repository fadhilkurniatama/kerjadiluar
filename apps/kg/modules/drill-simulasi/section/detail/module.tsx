import { FC, ReactElement } from 'react';
import { BaseLayout } from '../../../../components';
import { BreadCrumb } from '@kampus-gratis/components/atoms';
import { rescheduleBreadCumbs } from './constant';
import { DetailContent } from './section/content';

export const DetailModule: FC = (): ReactElement => {
  return (
    <BaseLayout>
      <BreadCrumb items={rescheduleBreadCumbs} />
      <div className="w-full max-w-[1440px] mx-auto">
        <DetailContent />
      </div>
    </BaseLayout>
  );
};
