import { NextPage } from 'next';
import { ReactElement } from 'react';
import { ConsultationAndServiceModule } from '../../modules/konsultasi-dan-layanan';
import { BaseLayout } from '../../components/layouts/base/section';
import { BreadCrumb } from '@kampus-gratis/components/atoms';
import { consultasionService } from '../../modules/konsultasi-dan-layanan';

const ConsultationAndServicePage: NextPage = (): ReactElement => {
  return (
    <BaseLayout>
      <BreadCrumb items={consultasionService} />
      <ConsultationAndServiceModule />
    </BaseLayout>
  );
};

export default ConsultationAndServicePage;
