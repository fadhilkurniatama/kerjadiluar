import { notFound } from 'next/navigation';
import { BaseLayout } from '../../../components/layouts/base';
import { LayoutFooter } from '../../../components/footer/footer-layout/footer';
import { supabaseAdmin } from '@/lib/supabase';
import { AkomodasiDetailClient } from './client';

type PageProps = {
  params: { id: string };
};

export default async function AkomodasiDetailPage({ params }: PageProps) {
  const { data: akomodasi } = await supabaseAdmin.from('akomodasi').select('*').eq('id', params.id).single();

  if (!akomodasi) {
    notFound();
  }

  return (
    <BaseLayout title={akomodasi.name}>
      <AkomodasiDetailClient akomodasi={akomodasi} />
      <LayoutFooter />
    </BaseLayout>
  );
}
