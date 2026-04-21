import { Metadata } from 'next';
import { LayoutFooter } from '../../../../components/footer';
import { BaseLayout } from '../../../../components/layouts/base/section';
import { ProgramPersiapanDaftarModule } from '../../../../modules/program-persiapan/daftar/module';

interface Props {
    params: { id: string };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    return {
        title: 'Pendaftaran Program | KerjaDiluar',
        description: 'Daftar program persiapan kerja luar negeri.',
    };
}

export default function ProgramPersiapanDaftarPage({ params }: Props) {
    return (
        <BaseLayout title="Pendaftaran Program Persiapan">
            <ProgramPersiapanDaftarModule id={params.id} />
            <LayoutFooter />
        </BaseLayout>
    );
}
