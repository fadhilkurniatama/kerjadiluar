'use client';

import { useState } from 'react';
import { PIPELINE_STEPS, PipelineStep } from '../../../../types/pipeline';
import { useUpdateStatus } from '../../../../hooks/peserta/hook';

type Props = {
  participantId: string;
  participantName: string;
  currentStage: PipelineStep;
  currentStageLabel: string;
};

export default function StatusUpdater({ participantId, participantName, currentStage, currentStageLabel }: Props) {
  const [showModal, setShowModal] = useState(false);
  const [selectedStage, setSelectedStage] = useState<PipelineStep | null>(null);
  const [reason, setReason] = useState('');
  const mutation = useUpdateStatus();

  const handleSelect = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const val = Number(e.target.value) as PipelineStep;
    if (val !== currentStage) {
      setSelectedStage(val);
      setShowModal(true);
    }
  };

  const handleConfirm = () => {
    if (!selectedStage) return;
    mutation.mutate(
      { id: participantId, newStage: selectedStage, reason },
      {
        onSuccess: () => {
          setShowModal(false);
          setSelectedStage(null);
          setReason('');
        },
      }
    );
  };

  const handleCancel = () => {
    setShowModal(false);
    setSelectedStage(null);
    setReason('');
  };

  const selectedLabel = PIPELINE_STEPS.find((s) => s.step === selectedStage)?.label || '';

  return (
    <div className="rounded-xl bg-white p-6 shadow-sm">
      <h3 className="mb-3 text-lg font-semibold text-gray-900">Ubah Status Pipeline</h3>
      <select
        value={currentStage}
        onChange={handleSelect}
        className="rounded-lg border border-gray-300 px-4 py-2 text-sm focus:border-red-500 focus:outline-none w-full sm:w-auto"
      >
        {PIPELINE_STEPS.map((s) => (
          <option key={s.step} value={s.step}>
            {s.step}. {s.label}
          </option>
        ))}
      </select>

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <div className="mx-4 w-full max-w-md rounded-xl bg-white p-6 shadow-xl">
            <h4 className="text-lg font-semibold text-gray-900">Konfirmasi Perubahan</h4>
            <p className="mt-2 text-sm text-gray-600">
              Ubah status <span className="font-medium">{participantName}</span> dari{' '}
              <span className="font-medium text-blue-600">{currentStageLabel}</span> ke{' '}
              <span className="font-medium text-red-600">{selectedLabel}</span>?
            </p>
            <textarea
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              placeholder="Alasan perubahan (opsional)..."
              className="mt-4 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-red-500 focus:outline-none"
              rows={3}
            />
            <div className="mt-4 flex justify-end gap-3">
              <button
                onClick={handleCancel}
                className="rounded-lg border border-gray-300 px-4 py-2 text-sm hover:bg-gray-50"
              >
                Batal
              </button>
              <button
                onClick={handleConfirm}
                disabled={mutation.isLoading}
                className="rounded-lg bg-red-600 px-4 py-2 text-sm text-white hover:bg-red-700 disabled:opacity-50"
              >
                {mutation.isLoading ? 'Memproses...' : 'Konfirmasi'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
