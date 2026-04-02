'use client';

import { useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { useRouter } from 'next/navigation';
import {
  useInterviewDetail,
  useConfirmInterview,
} from '@/hooks/interview-awal/hook';
import { BaseLayout } from '@/components';
import { LayoutFooter } from '@/components/footer/footer-layout';
import InterviewInfo from './components/interview-info';
import ConfirmModal from '../components/confirm-modal';

export default function InterviewAwalDetailModule({ id }: { id: string }) {
  const router = useRouter();
  const { data: interview, isLoading, isError } = useInterviewDetail(id);
  const confirmMutation = useConfirmInterview();
  const [showConfirm, setShowConfirm] = useState(false);

  if (isLoading)
    return (
      <BaseLayout>
        <div className="max-w-3xl mx-auto px-4 py-10 space-y-4 animate-pulse">
          <div className="h-8 w-32 rounded bg-gray-200" />
          <div className="h-64 rounded-xl bg-gray-200" />
          <div className="h-32 rounded-xl bg-gray-200" />
        </div>
      </BaseLayout>
    );

  if (isError || !interview)
    return (
      <BaseLayout>
        <div className="flex flex-col items-center justify-center py-20">
          <p className="text-gray-500">Interview tidak ditemukan.</p>
          <button
            onClick={() => router.back()}
            className="mt-3 rounded-full px-4 py-2 text-sm font-semibold text-white"
            style={{
              background: 'linear-gradient(135deg, #c0392b 0%, #d81b60 100%)',
            }}
          >
            Kembali
          </button>
        </div>
      </BaseLayout>
    );

  const handleConfirm = () => {
    confirmMutation.mutate(interview.id, {
      onSuccess: () => setShowConfirm(false),
    });
  };

  return (
    <BaseLayout>
      <div className="min-h-screen" style={{ background: '#f5f3ee' }}>
        <div className="bg-white border-b border-gray-200 px-4 sm:px-6 lg:px-8 py-4">
          <div className="max-w-3xl mx-auto flex items-center gap-3">
            <button
              onClick={() => router.back()}
              className="flex items-center gap-1 text-sm font-semibold text-red-600 hover:text-red-700"
            >
              <ArrowLeft className="h-4 w-4" /> Kembali
            </button>
            <h1 className="text-lg font-bold text-gray-900">
              Detail Interview
            </h1>
          </div>
        </div>
        <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <InterviewInfo
            interview={interview}
            onConfirm={() => setShowConfirm(true)}
          />
        </main>
        {showConfirm && (
          <ConfirmModal
            interview={interview}
            onConfirm={handleConfirm}
            onCancel={() => setShowConfirm(false)}
            isLoading={confirmMutation.isLoading}
          />
        )}
      </div>
      <LayoutFooter />
    </BaseLayout>
  );
}
