import { Metadata } from 'next';
import { ResetModule } from '../../../../modules/auth/reset-password';

export const metadata: Metadata = {
  title: 'Kerjadiluar - Reset Password',
  description:
    'Platform persiapan kerja ke luar negeri terlengkap di Indonesia, dari pelatihan hingga penempatan kerja',
};

const ResetPages = ({ params }: { params: { token: string } }) => {
  return <ResetModule params={params} />;
};

export default ResetPages;
