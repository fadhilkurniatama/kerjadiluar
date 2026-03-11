import { Metadata } from 'next';
import LowonganDiluarModule from '../../modules/lowongan-diluar/module';
import { BaseLayout } from '../../components/layouts/base/section';

export const metadata: Metadata = {
  title: 'Lowongan Diluar',
  description: 'Temukan berbagai lowongan kerja legal di Jepang dan Korea',
};

export default function LowonganDiluarPage() {
  return (
    <BaseLayout>
      <section className="min-h-screen bg-neutral-50">
        <LowonganDiluarModule />
      </section>
    </BaseLayout>
  );
}
