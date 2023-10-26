import { BaseLayout } from '../../components/layouts/base/section';
import { DashboardModule } from '../../modules/dashboard/module';
import { Metadata, NextPage } from 'next';

export const metadata: Metadata = {
  title: 'Kampus Gratis - Beranda',
  description:
    'Platform belajar gratis pertama di Indonesia, belajar mudah dengan kampus gratis bisa diakses siapapun khususnya kaum marginal',
};

const DashboardPage: NextPage = () => {
  return (
    <BaseLayout title="Dashboard">
      <DashboardModule />;
    </BaseLayout>
  );
};

export default DashboardPage;
