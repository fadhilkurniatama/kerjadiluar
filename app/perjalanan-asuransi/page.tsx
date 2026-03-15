import { PerjalananAsuransiModule } from '../../modules/perjalanan-asuransi/module';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Kerjadiluar - Perjalanan & Asuransi',
  description:
    'Paket perjalanan lengkap dengan asuransi terjamin ke Jepang dan Korea. Temukan paket perjalanan terbaik untuk kebutuhan Anda.',
};

export default function PerjalananAsuransiPage() {
  return <PerjalananAsuransiModule />;
}
