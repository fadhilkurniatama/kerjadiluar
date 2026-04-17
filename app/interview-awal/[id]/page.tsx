import InterviewAwalDetailModule from '@/modules/interview-awal/detail/module';

export default function InterviewAwalDetailPage({
  params,
}: {
  params: { id: string };
}) {
  return <InterviewAwalDetailModule id={params.id} />;
}
