'use client';
import { BreadCrumb } from '@kampus-gratis/components/atoms';
import { BaseLayout } from '../../components';
import { NextPage } from 'next';
import { ReactElement } from 'react';
import { distributionService } from '../../utils/constantPenyaluranKerja';
import { DistributionOfWorkModule } from '../../modules/penyaluran-kerja/module';
import FooterCredit from '../../components/footer/footer-credit/footer-credit';

const DistributionOfWorkPage: NextPage = (): ReactElement => {
  return (
    <BaseLayout>
      <BreadCrumb items={distributionService} />
      <DistributionOfWorkModule />
      <FooterCredit />
    </BaseLayout>
  );
};

export default DistributionOfWorkPage;
