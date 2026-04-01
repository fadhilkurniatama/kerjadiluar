import LowonganDetailModule from '@/modules/admin/lowongan/detail/module';

export default function LowonganDetailPage({ params }: { params: { id: string } }) {
  return <LowonganDetailModule id={params.id} />;
}
