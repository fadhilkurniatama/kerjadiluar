import RekrutmenDetailModule from '@/modules/admin/rekrutmen/detail/module';

export default function RekrutmenDetailPage({ params }: { params: { id: string } }) {
  return <RekrutmenDetailModule id={params.id} />;
}
