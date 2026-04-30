import { notFound } from 'next/navigation';
import { BaseLayout } from '../../../components/layouts/base';
import { LayoutFooter } from '../../../components/footer/footer-layout/footer';
import { VisaDetailModule } from '../../../modules/visa-izin-tinggal/detail';
import { supabaseAdmin } from '@/lib/supabase';

type PageProps = {
  params: Promise<{ id: string }>;
};

export default async function VisaDetailPage({ params }: PageProps) {
  const { id } = await params;
  const { data: visa } = await supabaseAdmin.from('visa_type').select('*').eq('id', id).single();

  if (!visa) {
    notFound();
  }

  return (
    <BaseLayout title={visa.name}>
      <VisaDetailModule visa={visa} />
      <LayoutFooter />
    </BaseLayout>
  );
}
