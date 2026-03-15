import { Metadata } from 'next';
import TesSertifikasiModule from '../../modules/tes-sertifikasi/module';
import { BaseLayout } from '../../components/layouts/base/section';

export const metadata: Metadata = {
  title: 'Tes & Sertifikasi',
  description: 'Tes kompetensi dan sertifikasi untuk kerja di luar negeri',
};

export default function TesSertifikasiPage() {
  return (
    <BaseLayout>
      <section className="min-h-screen bg-neutral-50">
        <TesSertifikasiModule />
      </section>
    </BaseLayout>
  );
}
