import { Metadata } from 'next';
import { LayoutFooter } from '../../../components/footer';
import { BaseLayout } from '../../../components/layouts/base/section';
import { ProgramPersiapanDetailModule } from '../../../modules/program-persiapan/detail/module';
import { DUMMY_PROGRAM_PERSIAPAN } from '../../../hooks/program-persiapan/constant';

interface Props {
    params: { id: string };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const program = DUMMY_PROGRAM_PERSIAPAN.find((p) => p.id === params.id);
    return {
        title: program
            ? `${program.name} | Program Persiapan KerjaDiluar`
            : 'Program Persiapan | KerjaDiluar',
        description: program?.description ?? 'Detail program persiapan kerja luar negeri.',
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
