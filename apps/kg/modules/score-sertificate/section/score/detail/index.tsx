import { BaseLayout } from '@kampus-gratis/apps/kg/components';
import { BreadCrumb } from '@kampus-gratis/components/atoms';
import { detailScoreBreadCumbs } from '../../../constant';

export default function DetailScore() {
  return (
    <BaseLayout>
      <BreadCrumb items={detailScoreBreadCumbs} bgColor="bg-gray-50" />
      <section className="py-1 bg-[#FAFAFA] px-6 md:px-14 lg:px-16">
        <main className="max-w-[1440px] mx-auto mb-20 py-4">DetailScore</main>
      </section>
    </BaseLayout>
  );
}
