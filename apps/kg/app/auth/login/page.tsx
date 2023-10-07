import { LoginModule } from '../../../modules/auth/login/module';
import { Metadata, NextPage } from 'next';
import { authOptions } from '../../api/auth/[...nextauth]/options';
import { getServerSession } from 'next-auth';
import { redirect } from 'next/navigation';

export const metadata: Metadata = {
  title: 'Kampus Gratis - Login',
  description:
    'Platform belajar gratis pertama di Indonesia, belajar mudah dengan kampus gratis bisa diakses siapapun khususnya kaum marginal',
};

const LoginPages: NextPage = async () => {
  const session = await getServerSession(authOptions);

  if (session) {
    redirect('/dashboard');
  }

  return <LoginModule />;
};

export default LoginPages;
