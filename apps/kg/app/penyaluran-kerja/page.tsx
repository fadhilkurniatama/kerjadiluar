'use client';
import { BreadCrumb } from '@kampus-gratis/components/atoms';
import { BaseLayout } from '../../components';
import { NextPage } from 'next';
import { ReactElement } from 'react';
import { distributionService } from '../../utils/constantPenyaluranKerja';
import { DistributionOfWorkModule } from '../../modules/penyaluran-kerja/module';

const DistributionOfWorkPage: NextPage = (): ReactElement => {
  return (
    <BaseLayout>
      <BreadCrumb items={distributionService} />
      <DistributionOfWorkModule />
    </BaseLayout>
  );
};

export default DistributionOfWorkPage;
