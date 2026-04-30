import { Metadata } from 'next';
import { LayoutFooter } from '../../../../components/footer';
import { BaseLayout } from '../../../../components/layouts/base/section';
import { PelatihanDaftarModule } from '../../../../modules/pelatihan/daftar/module';
import { supabaseAdmin } from '@/lib/supabase';

interface Props {
    params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { id } = await params;
    const { data: pelatihan } = await supabaseAdmin.from('pelatihan').select('name, description').eq('id', id).single();
    return {
        title: pelatihan
            ? `Daftar ${pelatihan.name} | Pelatihan KerjaDiluar`
            : 'Pendaftaran Pelatihan | KerjaDiluar',
        description: pelatihan?.description ?? 'Daftar pelatihan kerja luar negeri.',
    };
}

export default async function PelatihanDaftarPage({ params }: Props) {
    const { id } = await params;
    return (
        <BaseLayout title="Pendaftaran Pelatihan">
            <PelatihanDaftarModule id={id} />
            <LayoutFooter />
        </BaseLayout>
    );
}
