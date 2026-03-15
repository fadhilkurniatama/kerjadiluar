import { ProfileModule } from '../../modules/profile/module';
import { BaseLayout } from '../../components/layouts/base/section';
import { Metadata, NextPage } from 'next';
import { ReactElement } from 'react';

export const metadata: Metadata = {
  title: 'Profil',
  description:
    'Platform persiapan kerja luar negeri — bantu kamu kerja ke Jepang & Korea lebih mudah, cepat, dan terjangkau',
};

const ProfilePage: NextPage = (): ReactElement => {
  return (
    <BaseLayout title="Profile User">
      <ProfileModule />
    </BaseLayout>
  );
};

export default ProfilePage;
