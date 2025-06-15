import { ReactElement } from 'react';
import { Metadata } from 'next';

import { BaseLayout } from 'apps/kg/components';
import { TesMinatGenderModule } from '@kampus-gratis/apps/kg/modules/tes-minat-bakat/minat';
import FooterCredit from 'apps/kg/components/footer/footer-credit/footer-credit';

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: `Tes Minat & Bakat - Tes Minat`,
    description:
      'Platform belajar gratis pertama di Indonesia, belajar mudah dengan kampus gratis bisa diakses siapapun khususnya kaum marginal',
  };
}

const TesMinatGenderPage = (): ReactElement => {
  return (
    <BaseLayout title="Test Minat & Bakat">
      <TesMinatGenderModule />
      <FooterCredit />
    </BaseLayout>
  );
};

export default TesMinatGenderPage;
