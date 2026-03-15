import { Metadata } from 'next';
import { LayoutFooter } from '../../../../../components/footer';
import { BaseLayout } from '../../../../../components/layouts/base/section';
import { ProgramPersiapanSuksesModule } from '../../../../../modules/program-persiapan/daftar/sukses/module';

interface Props {
    params: { id: string };
}

export const metadata: Metadata = {
    title: 'Pendaftaran Berhasil | Program Persiapan KerjaDiluar',
    description: 'Pendaftaran program persiapan Anda berhasil!',
};

export default function ProgramPersiapanSuksesPage({ params }: Props) {
    return (
        <BaseLayout title="Pendaftaran Berhasil">
            <ProgramPersiapanSuksesModule id={params.id} />
            <LayoutFooter />
        </BaseLayout>
    );
}
