import { BaseLayout } from '../../../../components';
import { Metadata, NextPage } from 'next';
import { ReactElement } from 'react';
import FooterCredit from '../../../../components/footer/footer-credit/footer-credit';
import { ApplyLowonganModule } from '../../../../modules/lowongan-diluar/apply/module';
import { getLowonganById } from '../../../../hooks/lowongan-diluar/constant';
import { notFound } from 'next/navigation';

export async function generateMetadata({
  params,
}: {
  params: { id: string };
}): Promise<Metadata> {
  const lowongan = getLowonganById(params.id);

  if (!lowongan) {
    return {
      title: 'Lamar Pekerjaan - Kerjadiluar',
    };
  }

  return {
    title: `Lamar ${lowongan.judul} - Kerjadiluar`,
    description: `Lamar pekerjaan ${lowongan.judul} di ${lowongan.perusahaan}, ${lowongan.negara}`,
  };
}

const ApplyLowonganPage: NextPage<{ params: { id: string } }> = ({
  params,
}): ReactElement => {
  const lowonganData = getLowonganById(params.id);

  if (!lowonganData) {
    notFound();
  }

  return (
    <BaseLayout>
      <ApplyLowonganModule data={lowonganData} />
      <FooterCredit />
    </BaseLayout>
  );
};

export default ApplyLowonganPage;
