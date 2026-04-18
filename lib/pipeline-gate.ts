export const PIPELINE_STEPS: { step: number; label: string; path: string }[] = [
  { step: 1, label: 'Profil & Administrasi', path: '/administrasi' },
  { step: 2, label: 'Pelatihan', path: '/pelatihan' },
  { step: 3, label: 'Lowongan Kerja', path: '/lowongan' },
  { step: 4, label: 'CV & Portofolio', path: '/cv' },
  { step: 5, label: 'Rekrutmen Mitra', path: '/rekrutmen' },
  { step: 6, label: 'Tes & Sertifikasi', path: '/tes-sertifikasi' },
  { step: 7, label: 'Wawancara', path: '/wawancara-persetujuan' },
  { step: 8, label: 'Kontrak Program', path: '/kontrak' },
  { step: 9, label: 'Pembekalan', path: '/pembekalan' },
  { step: 10, label: 'Kontrak Kerja LN', path: '/kontrak-kerja' },
  { step: 11, label: 'Visa & Izin Tinggal', path: '/visa-izin-tinggal' },
  { step: 12, label: 'Perjalanan & Asuransi', path: '/perjalanan-asuransi' },
  { step: 13, label: 'Bantuan Darurat', path: '/bantuan-darurat' },
  { step: 14, label: 'Repatriasi', path: '/repatriasi' },
];

export function canAccessStep(currentStep: number, requiredStep: number): boolean {
  return currentStep >= requiredStep;
}

export function getStepInfo(step: number) {
  return PIPELINE_STEPS.find((s) => s.step === step);
}
