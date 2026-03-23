import { Montserrat } from 'next/font/google';
import { Provider } from './utils/Provider';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import BaseLayout from '@/modules/admin/base/BaseLayout';

export const metadata = {
  title: 'Kerjadiluar Admin',
  description: 'Panel Admin Kerjadiluar - Platform Penempatan Tenaga Kerja ke Jepang & Korea Selatan',
};
const Monst = Montserrat({
  subsets: ['latin'],
  display: 'swap',
});

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Provider>
      <div className={Monst.className}>
        <BaseLayout>
          {children}
        </BaseLayout>
        <ToastContainer />
      </div>
    </Provider>
  );
}
