import LamaranDetailModule from '@/modules/admin/lamaran/detail/module';

export default function LamaranDetailPage({ params }: { params: { id: string } }) {
  return <LamaranDetailModule id={params.id} />;
}
