import { DUMMY_PERJALANAN_ASURANSI } from '../../../../hooks/perjalanan-asuransi/constant';
import { BookingPerjalananModule } from '../../../../modules/perjalanan-asuransi/booking/module';
import { notFound } from 'next/navigation';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Booking Perjalanan - Kerjadiluar',
  description: 'Form booking paket perjalanan dan asuransi',
};

export default function BookingPerjalananPage({
  params,
}: {
  params: { id: string };
}) {
  const perjalanan = DUMMY_PERJALANAN_ASURANSI.find(
    (item) => item.id === params.id
  );

  if (!perjalanan) {
    notFound();
  }

  return <BookingPerjalananModule data={perjalanan} />;
}
