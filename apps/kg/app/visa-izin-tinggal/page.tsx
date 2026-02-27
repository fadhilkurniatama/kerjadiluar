import { Metadata } from 'next';
import VisaIzinTinggalModule from '../../modules/visa-izin-tinggal/module';
import { BaseLayout } from '../../components/layouts/base/section';

export const metadata: Metadata = {
  title: 'Visa & Izin Tinggal',
  description: 'Bantuan pengurusan visa dan izin tinggal',
};

export default function VisaIzinTinggalPage() {
  return (
    <BaseLayout>
      <section className="min-h-screen bg-neutral-50">
        <VisaIzinTinggalModule />
      </section>
    </BaseLayout>
  );
}
