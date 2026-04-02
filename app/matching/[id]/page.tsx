import { Metadata } from 'next';
import MatchingDetailModule from '@/modules/matching/detail/module';

export const metadata: Metadata = {
  title: 'Detail Match | Kerjadiluar',
  description: 'Detail lowongan yang cocok dengan profil Anda',
};

export default function MatchingDetailPage({ params }: { params: { id: string } }) {
  return <MatchingDetailModule id={params.id} />;
}
