import { Metadata } from 'next';
import SolusiLengkapModule from '../../modules/solusi-lengkap/module';
import { BaseLayout } from '../../components/layouts/base/section';

export const metadata: Metadata = {
  title: 'Solusi Lengkap',
  description: 'Solusi lengkap dari pendaftaran hingga keberangkatan',
};

export default function SolusiLengkapPage() {
  return (
    <BaseLayout>
      <section className="min-h-screen bg-neutral-50">
        <SolusiLengkapModule />
      </section>
    </BaseLayout>
  );
}
