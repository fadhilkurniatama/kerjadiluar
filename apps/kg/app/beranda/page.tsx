import { Metadata, NextPage } from 'next';
import { BaseLayout } from '../../components/layouts/base/section';
import { DashboardModule } from '../../modules/dashboard/module';

export const metadata: Metadata = {
  title: 'Kampus Gratis - Beranda',
  description:
    'Platform belajar gratis pertama di Indonesia, belajar mudah dengan kampus gratis bisa diakses siapapun khususnya kaum marginal',
};

const DashboardPage: NextPage = () => {
  return (
    <BaseLayout title="Dashboard">
      <main className="py-2 px-6 md:px-14 lg:px-16 bg-neutral-50 min-h-[220vh] w-full overflow-hidden">
        <div className="max-w-[1440px] mx-auto">
          <div className="grid grid-cols-3 gap-x-10">
            <DashboardModule />
          </div>
        </div>
      </main>
    </BaseLayout>
  );
};

export default DashboardPage;
