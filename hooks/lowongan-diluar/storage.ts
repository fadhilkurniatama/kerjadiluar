// Local storage helper untuk menyimpan data lamaran
export interface ILamaranData {
  id: string;
  lowonganId: string;
  judul: string;
  perusahaan: string;
  negara: 'Jepang' | 'Korea';
  kota: string;
  tipeKontrak: string;
  tanggalLamar: string;
  status: 'pending' | 'review' | 'interview' | 'accepted' | 'rejected';
  catatan?: string;
  namaLengkap: string;
  email: string;
  nomorTelepon: string;
  cvFileName: string;
  portfolioLink?: string;
  suratLamaranFileName?: string;
  suratLamaranLink?: string;
}

const STORAGE_KEY = 'lowongan_diluar_lamaran';

export const saveLamaran = (data: ILamaranData): void => {
  if (typeof window === 'undefined') return;

  const existing = getLamaranList();
  const updated = [...existing, data];
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
};

export const getLamaranList = (): ILamaranData[] => {
  if (typeof window === 'undefined') return [];

  const data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : [];
};

export const getLamaranById = (id: string): ILamaranData | undefined => {
  const list = getLamaranList();
  return list.find((item) => item.id === id);
};

export const updateLamaranStatus = (
  id: string,
  status: ILamaranData['status'],
  catatan?: string
): void => {
  if (typeof window === 'undefined') return;

  const list = getLamaranList();
  const updated = list.map((item) =>
    item.id === id ? { ...item, status, catatan } : item
  );
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
};

export const deleteLamaran = (id: string): void => {
  if (typeof window === 'undefined') return;

  const list = getLamaranList();
  const updated = list.filter((item) => item.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
};

export const clearAllLamaran = (): void => {
  if (typeof window === 'undefined') return;
  localStorage.removeItem(STORAGE_KEY);
};
