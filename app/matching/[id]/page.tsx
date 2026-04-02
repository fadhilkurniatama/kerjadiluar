import { Metadata } from 'next';
import MatchingDetailModule from '@/modules/matching/detail/module';

export const metadata: Metadata = {
  title: 'Detail Match | Kerjadiluar',
  description: 'Detail informasi matching lowongan',
};

interface MatchingDetailPageProps {
  params: {
    id: string;
  };
}

export default function MatchingDetailPage({ params }: MatchingDetailPageProps) {
  return <MatchingDetailModule id={params.id} />;
}
