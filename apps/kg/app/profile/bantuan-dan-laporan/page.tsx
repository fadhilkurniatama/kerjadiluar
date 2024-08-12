import { BaseLayout } from '../../../components/layouts/base/section';
import { ProfileModule } from '../../../modules/profile/module';
import { Metadata, NextPage } from 'next';

export const metadata: Metadata = {
  title: 'Bantuan dan Laporan',
  description:
    'Platform belajar gratis pertama di Indonesia, belajar mudah dengan kampus gratis bisa diakses siapapun khususnya kaum marginal',
};

const ProfileEditPage: NextPage = () => {
  return (
    <BaseLayout title="Bantuan dan Laporan">
      <ProfileModule />
    </BaseLayout>
  );
};

export default ProfileEditPage;
