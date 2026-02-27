import { Metadata } from 'next';
import PendampinganTempatTinggalModule from '../../modules/pendampingan-tempat-tinggal/module';
import { BaseLayout } from '../../components/layouts/base/section';

export const metadata: Metadata = {
  title: 'Pendampingan & Tempat Tinggal',
  description: 'Layanan pendampingan dan bantuan tempat tinggal di luar negeri',
};

export default function PendampinganTempatTinggalPage() {
  return (
    <BaseLayout>
      <section className="min-h-screen bg-neutral-50">
        <PendampinganTempatTinggalModule />
      </section>
    </BaseLayout>
  );
}
