import { Montserrat } from 'next/font/google';
import BaseLayout from '@/modules/admin/base/BaseLayout';
import { Toaster } from 'sonner';

export const metadata = {
  title: 'Kerjadiluar Admin',
  description:
    'Panel Admin Kerjadiluar - Platform Penempatan Tenaga Kerja ke Jepang & Korea Selatan',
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
    <div className={Monst.className}>
      <BaseLayout>{children}</BaseLayout>
      <Toaster position="top-right" richColors />
    </div>
  );
}
