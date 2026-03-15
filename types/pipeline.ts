export const PIPELINE_STEPS = [
  { step: 1, label: 'Daftar', color: '#EF4444' },
  { step: 2, label: 'Pelatihan Gratis', color: '#3B82F6' },
  { step: 3, label: 'Lihat Lowongan', color: '#3B82F6' },
  { step: 4, label: 'Upload CV', color: '#3B82F6' },
  { step: 5, label: 'Matching', color: '#3B82F6' },
  { step: 6, label: 'Test & Interview Awal', color: '#3B82F6' },
  { step: 7, label: 'Kontrak Program', color: '#3B82F6' },
  { step: 8, label: 'Pembekalan & Sertifikasi', color: '#F97316' },
  { step: 9, label: 'Interview Perusahaan LN', color: '#F97316' },
  { step: 10, label: 'Kontrak Kerja LN', color: '#22C55E' },
  { step: 11, label: 'Administrasi & Perizinan', color: '#3B82F6' },
  { step: 12, label: 'Bekerja di LN', color: '#EF4444' },
  { step: 13, label: 'Kontrak Habis', color: '#3B82F6' },
  { step: 14, label: 'Pulang ke Indonesia', color: '#F97316' },
] as const;

export type PipelineStep = (typeof PIPELINE_STEPS)[number]['step'];

export type PipelineHistoryEntry = {
  step: PipelineStep;
  enteredAt: string;
  exitedAt?: string;
  exitReason?: string;
};
