import { Metadata } from 'next';
import { LayoutFooter } from '../../../../components/footer';
import { BaseLayout } from '../../../../components/layouts/base/section';
import { ProgramPersiapanDaftarModule } from '../../../../modules/program-persiapan/daftar/module';
import { prisma } from '@/lib/prisma';

interface Props {
    params: { id: string };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const program = await prisma.programPersiapan.findUnique({ where: { id: params.id } });
    return {
        title: program
            ? `Daftar ${program.name} | Program Persiapan KerjaDiluar`
            : 'Pendaftaran Program | KerjaDiluar',
        description: program?.description ?? 'Daftar program persiapan kerja luar negeri.',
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
