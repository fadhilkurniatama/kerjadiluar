import { Metadata } from 'next';
import InterviewAwalModule from '@/modules/interview-awal/module';

export const metadata: Metadata = {
  title: 'Kerjadiluar - Interview Awal',
  description:
    'Pantau jadwal interview awal, konfirmasi kehadiran, dan lihat hasil interview kamu.',
};

export default function InterviewAwalPage() {
  return <InterviewAwalModule />;
}
