'use client';

import { useParticipantDetail } from '../../../hooks/peserta/hook';
import ParticipantHeader from './components/participant-header';
import DocumentReview from './components/document-review';
import ProgressTimeline from './components/progress-timeline';
import StatusUpdater from './components/status-updater';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';

function DetailSkeleton() {
  return (
    <div className="space-y-6 animate-pulse">
      <div className="h-48 rounded-xl bg-gray-200" />
      <div className="h-24 rounded-xl bg-gray-200" />
      <div className="h-64 rounded-xl bg-gray-200" />
      <div className="h-96 rounded-xl bg-gray-200" />
    </div>
  );
}

export default function PesertaDetailModule({ id }: { id: string }) {
  const { data: participant, isLoading, isError, refetch } = useParticipantDetail(id);

  if (isLoading) return <DetailSkeleton />;

  if (isError || !participant) {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <p className="text-gray-500">Gagal memuat data peserta.</p>
        <button
          onClick={() => refetch()}
          className="mt-3 rounded-lg bg-red-600 px-4 py-2 text-sm text-white hover:bg-red-700"
        >
          Coba Lagi
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2 text-sm text-gray-500">
        <Link href="/peserta" className="hover:text-red-600">Peserta</Link>
        <ChevronRight className="h-4 w-4" />
        <span className="text-gray-900">{participant.name}</span>
      </div>

      <ParticipantHeader participant={participant} />

      <StatusUpdater
        participantId={participant.id}
        participantName={participant.name}
        currentStage={participant.stage}
        currentStageLabel={participant.stageLabel}
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <DocumentReview documents={participant.documents} />
        <ProgressTimeline
          currentStep={participant.stage}
          history={participant.pipelineHistory}
        />
      </div>
    </div>
  );
}
