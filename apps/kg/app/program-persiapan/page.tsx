import { Metadata, NextPage } from 'next';
import { LayoutFooter } from '../../components/footer';
import { BaseLayout } from '../../components/layouts/base/section';
import { ProgramPersiapanModule } from '../../modules/program-persiapan';

export const metadata: Metadata = {
    title: 'Program Persiapan Kerja Luar Negeri | KerjaDiluar',
    description:
        'Ikuti program persiapan kerja luar negeri terbaik — kuasai bahasa, teknologi, dan soft skill untuk karir global Anda.',
};

const ProgramPersiapanPage: NextPage = () => {
    return (
        <BaseLayout title="Program Persiapan">
            <ProgramPersiapanModule />
            <LayoutFooter />
        </BaseLayout>
    );
};

export default ProgramPersiapanPage;
