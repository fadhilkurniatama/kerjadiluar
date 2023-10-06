import { getServerSession } from 'next-auth';
import { Metadata, NextPage } from 'next';
import { authOptions } from '../../api/auth/[...nextauth]/options';
import { redirect } from 'next/navigation';
import { VerifySuccessModule } from '../../../modules/auth/verify-success';

export const metadata: Metadata = {
  title: 'Kampus Gratis - Verifikasi Berhasil',
  description:
    'Platform belajar gratis pertama di Indonesia, belajar mudah dengan kampus gratis bisa diakses siapapun khususnya kaum marginal',
};

const SuccessVeriryPage: NextPage = async () => {
  const session = await getServerSession(authOptions);

  if (session) {
    redirect('/dashboard');
  }
  return <VerifySuccessModule />;
};

export default SuccessVeriryPage;
