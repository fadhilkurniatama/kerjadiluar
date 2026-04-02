import { Metadata } from 'next';
import VisaDetailModule from '@/modules/admin/visa/detail/module';

export const metadata: Metadata = {
  title: 'Detail Pengajuan Visa | Admin Kerjadiluar',
  description: 'Detail pengajuan visa peserta',
};

export default function VisaDetailPage({ params }: { params: { id: string } }) {
  return <VisaDetailModule id={params.id} />;
}
