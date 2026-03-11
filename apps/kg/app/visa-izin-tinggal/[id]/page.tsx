import { VisaDetailModule } from '../../../modules/visa-izin-tinggal/detail';

export default function VisaDetailPage({ params }: { params: { id: string } }) {
  return <VisaDetailModule id={params.id} />;
}
