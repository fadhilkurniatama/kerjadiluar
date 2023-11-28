'use client';
import { DetailLiveModule } from '../../modules/live-mentoring/detail/module';

export default function LiveMentoring(params:any) {
  return (
    <div>
      <DetailLiveModule sessionId={params.sessionId} mentoringId={params.mentoringId}/>
    </div>
  );
}
