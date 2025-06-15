import { ReactElement } from 'react';
import { Metadata } from 'next';

import { BaseLayout } from 'apps/kg/components';
import { TesBakatGenderModule } from '@kampus-gratis/apps/kg/modules/tes-minat-bakat/bakat/gender';
import FooterCredit from 'apps/kg/components/footer/footer-credit/footer-credit';

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: `Tes Minat & Bakat - Tes Bakat`,
    description:
      'Platform belajar gratis pertama di Indonesia, belajar mudah dengan kampus gratis bisa diakses siapapun khususnya kaum marginal',
  };
}

const TesBakatGenderPage = (): ReactElement => {
  return (
    <BaseLayout title="Test Minat & Bakat">
      <TesBakatGenderModule />
      <FooterCredit />
    </BaseLayout>
  );
};

export default TesBakatGenderPage;
