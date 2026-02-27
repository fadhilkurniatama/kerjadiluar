import { Metadata } from 'next';
import PelatihanModule from '../../modules/pelatihan/module';
import { BaseLayout } from '../../components/layouts/base/section';

export const metadata: Metadata = {
  title: 'Pelatihan',
  description: 'Program pelatihan untuk mempersiapkan kerja di luar negeri',
};

export default function PelatihanPage() {
  return (
    <BaseLayout>
      <section className="min-h-screen bg-neutral-50">
        <PelatihanModule />
      </section>
    </BaseLayout>
  );
}
