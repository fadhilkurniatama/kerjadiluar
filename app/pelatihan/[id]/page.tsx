import { Metadata, NextPage } from 'next';
import { BaseLayout } from '../../../components/layouts/base/section';
import { PelatihanDetailModule } from '../../../modules/pelatihan/detail/module';

interface PelatihanDetailPageProps {
  params: {
    id: string;
  };
}

export const metadata: Metadata = {
  title: 'Detail Pelatihan | KerjaDiluar',
  description: 'Informasi lengkap tentang pelatihan kerja luar negeri',
};

const PelatihanDetailPage: NextPage<PelatihanDetailPageProps> = ({ params }) => {
  return (
    <BaseLayout title="Detail Pelatihan">
      <PelatihanDetailModule id={params.id} />
    </BaseLayout>
  );
};

export default PelatihanDetailPage;
