import { Metadata, NextPage } from 'next';
import { BaseLayout } from '../../components/layouts/base';
import { LayoutFooter } from '../../components/footer/footer-layout/footer';
import { BantuanDaruratModule } from '../../modules/bantuan-darurat';

export const metadata: Metadata = {
    title: 'Bantuan Darurat 24/7 | KerjaDiluar',
    description: 'Layanan bantuan darurat 24/7 untuk pekerja di luar negeri. Hubungi kami untuk bantuan medis, hukum, kecelakaan kerja, kehilangan dokumen, dan kekerasan.',
};

const BantuanDaruratPage: NextPage = () => {
    return (
        <BaseLayout title="Bantuan Darurat">
            <BantuanDaruratModule />
            <LayoutFooter />
        </BaseLayout>
    );
};

export default BantuanDaruratPage;
