import { Metadata } from 'next';
import { LayoutFooter } from '../../../components/footer';
import { BaseLayout } from '../../../components/layouts/base/section';
import { ProgramPersiapanDetailModule } from '../../../modules/program-persiapan/detail/module';

interface Props {
    params: { id: string };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    return {
        title: 'Program Persiapan | KerjaDiluar',
        description: 'Detail program persiapan kerja luar negeri.',
    };
}

export default function ProgramPersiapanDetailPage({ params }: Props) {
    return (
        <BaseLayout title="Detail Program Persiapan">
            <ProgramPersiapanDetailModule id={params.id} />
            <LayoutFooter />
        </BaseLayout>
    );
}
