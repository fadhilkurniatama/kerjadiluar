import { Metadata } from 'next';
import ProgramPersiapanModule from '../../modules/program-persiapan/module';
import { BaseLayout } from '../../components/layouts/base/section';

export const metadata: Metadata = {
  title: 'Program Persiapan',
  description: 'Program persiapan lengkap untuk kerja di luar negeri',
};

export default function ProgramPersiapanPage() {
  return (
    <BaseLayout>
      <section className="min-h-screen bg-neutral-50">
        <ProgramPersiapanModule />
      </section>
    </BaseLayout>
  );
}
