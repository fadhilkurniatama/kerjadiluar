import { PerjalananAsuransiDetailModule } from '../../../../modules/perjalanan-asuransi/detail';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Detail Paket Perjalanan - Kerjadiluar',
  description:
    'Detail informasi paket perjalanan dan asuransi ke Jepang dan Korea',
};

export default function PerjalananAsuransiDetailPage() {
  return <PerjalananAsuransiDetailModule />;
}
