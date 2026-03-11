import { Metadata } from 'next';
import CaraDaftarModule from '../../modules/cara-daftar/module';
import { BaseLayout } from '../../components/layouts/base/section';

export const metadata: Metadata = {
  title: 'Cara Daftar',
  description: 'Panduan lengkap cara mendaftar program kerja luar negeri',
};

export default function CaraDaftarPage() {
  return (
    <BaseLayout>
      <section className="min-h-screen bg-neutral-50">
        <CaraDaftarModule />
      </section>
    </BaseLayout>
  );
}
