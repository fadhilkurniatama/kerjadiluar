import { Metadata } from 'next';
import { LayoutFooter } from '../../components/footer';
import { BaseLayout } from '../../components/layouts/base/section';
import { PembiayaanModule } from '../../modules/pembiayaan';

export const metadata: Metadata = {
    title: 'Pembiayaan | KerjaDiluar',
    description: 'Berbagai pilihan skema pembiayaan untuk program persiapan kerja luar negeri - Cicilan, Beasiswa, dan Sponsor Perusahaan.',
};

export default function PembiayaanPage() {
    return (
        <BaseLayout title="Pembiayaan">
            <PembiayaanModule />
            <LayoutFooter />
        </BaseLayout>
    );
}
