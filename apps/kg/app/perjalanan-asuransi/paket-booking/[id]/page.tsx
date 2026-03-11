import { DUMMY_PAKET_ASURANSI } from '../../../../hooks/perjalanan-asuransi/constant';
import { BookingPaketModule } from '../../../../modules/perjalanan-asuransi/paket-booking/module';
import { notFound } from 'next/navigation';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Pembelian Paket Asuransi - Kerjadiluar',
  description: 'Form pembelian paket asuransi perjalanan',
};

export default function BookingPaketPage({
  params,
}: {
  params: { id: string };
}) {
  const paket = DUMMY_PAKET_ASURANSI.find(
    (item) => item.id === params.id
  );

  if (!paket) {
    notFound();
  }

  return <BookingPaketModule data={paket} />;
}
