import { ScoreDetail } from '@kampus-gratis/apps/kg/modules/score-sertificate/section/score/scoreDetail/module';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Kampus Gratis - Nilai dan Sertifikat',
  description:
    'Platform belajar gratis pertama di Indonesia, belajar mudah dengan kampus gratis bisa diakses siapapun khususnya kaum marginal',
};

export default function DetailNilaiPages() {
  return <ScoreDetail />;
}
