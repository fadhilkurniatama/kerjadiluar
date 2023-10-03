import { getServerSession } from 'next-auth';
import { RegisterModule } from '../../../modules/auth/register/module';
import { Metadata, NextPage } from 'next';
import { authOptions } from '../../api/auth/[...nextauth]/options';
import { redirect } from 'next/navigation';

export const metadata: Metadata = {
  title: 'Kampus Gratis - Register',
  description:
    'Platform belajar gratis pertama di Indonesia, belajar mudah dengan kampus gratis bisa diakses siapapun khususnya kaum marginal',
};

const RegisterPages: NextPage = async () => {
  const session = await getServerSession(authOptions);

  if (session) {
    redirect('/dashboard');
  }
  return <RegisterModule />;
};

export default RegisterPages;
