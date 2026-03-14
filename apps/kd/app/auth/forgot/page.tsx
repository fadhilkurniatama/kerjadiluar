import { ForgotModule } from '../../../modules/auth/forgot/module';
import { Metadata, NextPage } from 'next';

export const metadata: Metadata = {
  title: 'Kerjadiluar - Lupa Password',
  description:
    'Platform persiapan kerja ke luar negeri terlengkap di Indonesia, dari pelatihan hingga penempatan kerja',
};

const ForgotPages: NextPage = async () => {
  return <ForgotModule />;
};

export default ForgotPages;
