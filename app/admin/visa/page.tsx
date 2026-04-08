import { Metadata } from 'next';
import VisaModule from '@/modules/admin/visa/module';

export const metadata: Metadata = {
  title: 'Kelola Visa & Perizinan | Admin Kerjadiluar',
  description: 'Kelola tipe visa dan pengajuan peserta',
};

export default function VisaPage() {
  return <VisaModule />;
}
