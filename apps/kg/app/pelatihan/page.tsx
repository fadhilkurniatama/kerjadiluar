import { Metadata, NextPage } from 'next';
import { LayoutFooter } from '../../components/footer';
import { BaseLayout } from '../../components/layouts/base/section';
import { PelatihanModule } from '../../modules/pelatihan/module';

export const metadata: Metadata = {
  title: 'Pelatihan Kerja Luar Negeri | KerjaDiluar',
  description:
    'Ikuti pelatihan intensif dari instruktur berpengalaman untuk mempersiapkan diri bekerja di luar negeri dengan skill profesional.',
};

const PelatihanPage: NextPage = () => {
  return (
    <BaseLayout title="Pelatihan">
      <PelatihanModule />
      <LayoutFooter />
    </BaseLayout>
  );
};

export default PelatihanPage;
