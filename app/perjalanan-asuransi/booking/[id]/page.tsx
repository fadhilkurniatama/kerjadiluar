import { BookingPerjalananModule } from '../../../../modules/perjalanan-asuransi/booking/module';
import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import { supabaseAdmin } from '@/lib/supabase';

export const metadata: Metadata = {
  title: 'Booking Perjalanan - Kerjadiluar',
  description: 'Form booking paket perjalanan dan asuransi',
};

export default async function BookingPerjalananPage({
  params,
}: {
  params: { id: string };
}) {
  const { data: perjalanan } = await supabaseAdmin.from('perjalanan').select('*').eq('id', params.id).single();

  if (!perjalanan) {
    notFound();
  }

  return <BookingPerjalananModule data={perjalanan} />;
}
