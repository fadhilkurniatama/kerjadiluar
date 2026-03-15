import { BaseLayout } from '../../../components/layouts/base/section';
import { ProfileModule } from '../../../modules/profile/module';
import { Metadata, NextPage } from 'next';

export const metadata: Metadata = {
  title: 'Bantuan dan Laporan',
  description:
    'Platform persiapan kerja luar negeri — bantu kamu kerja ke Jepang & Korea lebih mudah, cepat, dan terjangkau',
};

const ProfileEditPage: NextPage = () => {
  return (
    <BaseLayout title="Bantuan dan Laporan">
      <ProfileModule />
    </BaseLayout>
  );
};

export default ProfileEditPage;
