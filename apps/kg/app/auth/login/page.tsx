import { Metadata, NextPage } from 'next';
import { getServerSession } from 'next-auth';
import { redirect } from 'next/navigation';
import 'swiper/css';
import { LoginModule } from '../../../modules/auth/login/module';
import { authOptions } from '../../api/auth/[...nextauth]/options';

export const metadata: Metadata = {
  title: 'Kampus Gratis - Login',
  description:
    'Platform belajar gratis pertama di Indonesia, belajar mudah dengan kampus gratis bisa diakses siapapun khususnya kaum marginal',
};

const LoginPages: NextPage = async () => {
  const session = await getServerSession(authOptions);

  if (session) {
    redirect('/administration');
  }

  return <LoginModule />;
};

export default LoginPages;
