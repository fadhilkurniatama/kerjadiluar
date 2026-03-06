import { ReactElement } from 'react';
import { Metadata } from 'next';

import { BaseLayout } from 'apps/kg/components';
// import { GenderModule } from '@kampus-gratis/apps/kg/modules/tes-minat-bakat/gender';
import FooterCredit from 'apps/kg/components/footer/footer-credit/footer-credit';

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: `Tes Minat & Bakat - Jenis Kelamin`,
    description:
      'Platform belajar gratis pertama di Indonesia, belajar mudah dengan kampus gratis bisa diakses siapapun khususnya kaum marginal',
  };
}

const TesMinatBakatGenderPage = (): ReactElement => {
  return (
    <BaseLayout title="Test Minat & Bakat">
      {/* <GenderModule /> */}
      <FooterCredit />
    </BaseLayout>
  );
};

export default TesMinatBakatGenderPage;
