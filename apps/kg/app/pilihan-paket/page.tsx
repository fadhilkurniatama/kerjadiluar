import { Metadata } from 'next';
import PilihanPaketModule from '../../modules/pilihan-paket/module';
import { BaseLayout } from '../../components/layouts/base/section';

export const metadata: Metadata = {
  title: 'Pilihan Paket',
  description: 'Pilih paket yang sesuai dengan kebutuhan Anda',
};

export default function PilihanPaketPage() {
  return (
    <BaseLayout>
      <section className="min-h-screen bg-neutral-50">
        <PilihanPaketModule />
      </section>
    </BaseLayout>
  );
}
