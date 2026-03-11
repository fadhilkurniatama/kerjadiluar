import { Metadata } from 'next';
import WawancaraPersetujuanModule from '../../modules/wawancara-persetujuan/module';
import { BaseLayout } from '../../components/layouts/base/section';

export const metadata: Metadata = {
  title: 'Wawancara & Persetujuan',
  description: 'Persiapan wawancara dan proses persetujuan kerja di luar negeri',
};

export default function WawancaraPersetujuanPage() {
  return (
    <BaseLayout>
      <section className="min-h-screen bg-neutral-50">
        <WawancaraPersetujuanModule />
      </section>
    </BaseLayout>
  );
}
