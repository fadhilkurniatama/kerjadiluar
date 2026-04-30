import { notFound } from 'next/navigation';
import { BaseLayout } from '../../../components/layouts/base';
import { LayoutFooter } from '../../../components/footer/footer-layout/footer';
import { supabaseAdmin } from '@/lib/supabase';
import { AkomodasiDetailClient } from './client';

type PageProps = {
  params: Promise<{ id: string }>;
};

export default async function AkomodasiDetailPage({ params }: PageProps) {
  const { id } = await params;
  const { data: akomodasi } = await supabaseAdmin.from('akomodasi').select('*').eq('id', id).single();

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
