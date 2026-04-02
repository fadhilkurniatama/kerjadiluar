import { Metadata } from 'next';
import PerjalananModule from '@/modules/admin/perjalanan/module';

export const metadata: Metadata = {
  title: 'Kelola Perjalanan & Asuransi | Admin Kerjadiluar',
  description: 'Kelola perjalanan dan asuransi peserta',
};

export default function PerjalananPage() {
  return <PerjalananModule />;
}
