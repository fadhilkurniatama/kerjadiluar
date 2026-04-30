import { BookingPaketModule } from '../../../../modules/perjalanan-asuransi/paket-booking/module';
import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import { supabaseAdmin } from '@/lib/supabase';

export const metadata: Metadata = {
  title: 'Pembelian Paket Asuransi - Kerjadiluar',
  description: 'Form pembelian paket asuransi perjalanan',
};

export default async function BookingPaketPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const { data: paket } = await supabaseAdmin.from('asuransi').select('*').eq('id', id).single();

  if (!paket) {
    notFound();
  }

  return <BookingPaketModule data={paket} />;
}
