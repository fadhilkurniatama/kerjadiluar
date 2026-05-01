import { Metadata } from 'next';
import { LayoutFooter } from '../../../../components/footer';
import { BaseLayout } from '../../../../components/layouts/base/section';
import { PelatihanDaftarModule } from '../../../../modules/pelatihan/daftar/module';
import { supabaseAdmin } from '@/lib/supabase';

interface Props {
    params: { id: string };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { data: pelatihan } = await supabaseAdmin.from('pelatihan').select('name, description').eq('id', params.id).single();
    return {
        title: pelatihan
            ? `Daftar ${pelatihan.name} | Pelatihan KerjaDiluar`
            : 'Pendaftaran Pelatihan | KerjaDiluar',
        description: pelatihan?.description ?? 'Daftar pelatihan kerja luar negeri.',
    };
}

export default function PelatihanDaftarPage({ params }: Props) {
    return (
        <BaseLayout title="Pendaftaran Pelatihan">
            <PelatihanDaftarModule id={params.id} />
            <LayoutFooter />
        </BaseLayout>
    );
}
