import { Metadata } from 'next';
import { LayoutFooter } from '../../../../components/footer';
import { BaseLayout } from '../../../../components/layouts/base/section';
import { PembiayaanAjukanModule } from '../../../../modules/pembiayaan/ajukan/module';

interface Props {
    params: { schemeId: string };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    return {
        title: `Ajukan Pembiayaan | KerjaDiluar`,
        description: 'Ajukan pembiayaan untuk program persiapan kerja luar negeri.',
    };
}

export default function PembiayaanAjukanPage({ params }: Props) {
    return (
        <BaseLayout title="Ajukan Pembiayaan">
            <PembiayaanAjukanModule schemeId={params.schemeId} />
            <LayoutFooter />
        </BaseLayout>
    );
}
