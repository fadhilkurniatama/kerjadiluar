import { notFound } from 'next/navigation';
import { BaseLayout } from '../../../components/layouts/base';
import { LayoutFooter } from '../../../components/footer/footer-layout/footer';
import { VisaDetailModule } from '../../../modules/visa-izin-tinggal/detail';
import { VisaData } from '../../../hooks/visa-izin-tinggal/constant';

type PageProps = {
  params: {
    id: string;
  };
};

export default function VisaDetailPage({ params }: PageProps) {
  const visa = VisaData.find((v) => v.id === parseInt(params.id));

  if (!visa) {
    notFound();
  }

  return (
    <BaseLayout title={visa.type}>
      <VisaDetailModule visa={visa} />
      <LayoutFooter />
    </BaseLayout>
  );
}
