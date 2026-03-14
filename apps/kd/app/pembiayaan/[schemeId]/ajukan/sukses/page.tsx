import { Metadata } from 'next';
import { LayoutFooter } from '../../../../../components/footer';
import { BaseLayout } from '../../../../../components/layouts/base/section';
import { PembiayaanAjukanSuksesModule } from '../../../../../modules/pembiayaan/ajukan/sukses/module';

interface Props {
    params: { schemeId: string };
}

export const metadata: Metadata = {
    title: 'Pengajuan Berhasil | Pembiayaan KerjaDiluar',
    description: 'Pengajuan pembiayaan Anda berhasil dikirim.',
};

export default function PembiayaanAjukanSuksesPage({ params }: Props) {
    return (
        <BaseLayout title="Pengajuan Berhasil">
            <PembiayaanAjukanSuksesModule schemeId={params.schemeId} />
            <LayoutFooter />
        </BaseLayout>
    );
}
