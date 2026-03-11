import { Metadata } from 'next';
import RekrutmenKerjasamaModule from '../../modules/rekrutmen-kerjasama/module';
import { BaseLayout } from '../../components/layouts/base/section';

export const metadata: Metadata = {
  title: 'Rekrutmen & Kerjasama',
  description: 'Informasi rekrutmen dan kerjasama dengan perusahaan di luar negeri',
};

export default function RekrutmenKerjasamaPage() {
  return (
    <BaseLayout>
      <section className="min-h-screen bg-neutral-50">
        <RekrutmenKerjasamaModule />
      </section>
    </BaseLayout>
  );
}
