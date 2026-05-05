import { Metadata, NextPage } from 'next';
import { getServerSession } from 'next-auth';
import { redirect } from 'next/navigation';
import 'swiper/css';
import { LoginModule } from '../../../modules/auth/login/module';
import { authOptions } from '../../api/auth/[...nextauth]/options';

export const metadata: Metadata = {
  title: 'Login',
  description:
    'Platform persiapan kerja ke luar negeri terlengkap di Indonesia, dari pelatihan hingga penempatan kerja',
};

const LoginPages: NextPage = async () => {
  const session = await getServerSession(authOptions);
  
  if (session) {
    const role = (session.user as any)?.role;
    if (role === 'admin' || role === 'superadmin') {
      redirect('/admin/dashboard');
    }
    redirect('/beranda');
  }

  return <LoginModule />;
};

export default LoginPages;
