import { Metadata, NextPage } from 'next';
import { getServerSession } from 'next-auth';
import { redirect } from 'next/navigation';
import 'swiper/css';
import { VerifySuccessModule } from '../../../modules/auth/verify-success';
import { authOptions } from '../../api/auth/[...nextauth]/options';

export const metadata: Metadata = {
  title: 'Kerjadiluar - Verifikasi Berhasil',
  description:
    'Platform persiapan kerja ke luar negeri terlengkap di Indonesia, dari pelatihan hingga penempatan kerja',
};

const SuccessVeriryPage: NextPage = async () => {
  const session = await getServerSession(authOptions);

  if (session) {
    redirect('/beranda');
  }
  return <VerifySuccessModule />;
};

export default SuccessVeriryPage;
