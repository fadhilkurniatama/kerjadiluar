import { Metadata } from 'next';
import { LayoutFooter } from '../../../../../components/footer';
import { BaseLayout } from '../../../../../components/layouts/base/section';
import { PelatihanDaftarSuksesModule } from '../../../../../modules/pelatihan/daftar/sukses/module';

interface Props {
    params: { id: string };
}

export const metadata: Metadata = {
    title: 'Pendaftaran Berhasil | Pelatihan KerjaDiluar',
    description: 'Selamat! Pendaftaran pelatihan Anda berhasil.',
};

export default function PelatihanDaftarSuksesPage({ params }: Props) {
    return (
        <BaseLayout title="Pendaftaran Berhasil">
            <PelatihanDaftarSuksesModule id={params.id} />
            <LayoutFooter />
        </BaseLayout>
    );
}
