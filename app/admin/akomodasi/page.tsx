import { Metadata } from 'next';
import AkomodasiModule from '@/modules/admin/akomodasi/module';

export const metadata: Metadata = {
  title: 'Kelola Akomodasi | Admin Kerjadiluar',
  description: 'Kelola tempat tinggal peserta',
};

export default function AkomodasiPage() {
  return <AkomodasiModule />;
}
