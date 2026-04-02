import { Metadata } from 'next';
import MatchingModule from '@/modules/matching/module';

export const metadata: Metadata = {
  title: 'Matching Dashboard | Kerjadiluar',
  description: 'Temukan lowongan yang paling cocok dengan profil Anda',
};

export default function MatchingPage() {
  return <MatchingModule />;
}
