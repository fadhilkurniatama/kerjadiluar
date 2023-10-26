import { BaseLayout } from '../../../components/layouts/base/section';
import { ProfileModule } from '../../../modules/profile/module';
import { Metadata, NextPage } from 'next';

export const metadata: Metadata = {
  title: 'Kampus Gratis - Ubah Password',
  description:
    'Platform belajar gratis pertama di Indonesia, belajar mudah dengan kampus gratis bisa diakses siapapun khususnya kaum marginal',
};

const ProfileEditPage: NextPage = () => {
  return (
    <BaseLayout title="Ubah Profile">
      <ProfileModule />
    </BaseLayout>
  );
};

export default ProfileEditPage;
