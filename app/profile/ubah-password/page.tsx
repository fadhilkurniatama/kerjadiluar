import { BaseLayout } from '../../../components/layouts/base/section';
import { ProfileModule } from '../../../modules/profile/module';
import { Metadata, NextPage } from 'next';

export const metadata: Metadata = {
  title: 'Ubah Password',
  description:
    'Platform persiapan kerja luar negeri — bantu kamu kerja ke Jepang & Korea lebih mudah, cepat, dan terjangkau',
};

const ProfileEditPage: NextPage = () => {
  return (
    <BaseLayout title="Ubah Profile">
      <ProfileModule />
    </BaseLayout>
  );
};

export default ProfileEditPage;
