'use client';
import { LiveMentoringModul } from '../../../../../../modules/live-mentoring/module';

export default function LiveMentoringPage({ params }: any) {
  return (
    <div>
      <LiveMentoringModul sessionId={params.sessionId} />
    </div>
  );
}
