# ASSIGNMENT Intern 1 — Lowongan & Rekrutmen Mitra

**Branch:** `intern/1-lowongan-rekrutmen`
**Base dari:** `production`
**PR target:** `development`

---

## Modul yang Dikerjakan

1. **Lowongan Kerja** — halaman user browse & apply lowongan
2. **Rekrutmen Mitra** — halaman user lihat perusahaan mitra

---

## Setup

```bash
git clone [repo-url]
cd fe-kerjadiluar
git checkout intern/1-lowongan-rekrutmen
yarn install
yarn dev
# Buka http://localhost:4200
```

Buat file `.env.local` di root (minta ke lead):
```env
NEXTAUTH_SECRET=dev-secret-kerjadiluar
NEXTAUTH_URL=http://localhost:4200
```

> **Tidak perlu DATABASE_URL** — kamu pakai mock data, bukan database langsung.

---

## Aturan Wajib

```
❌ JANGAN SENTUH:
- prisma/schema.prisma
- app/api/
- middleware.ts
- next.config.js
- tailwind.config.js
- components/layouts/
- components/molecules/navbar/
- store/
- context/

✅ BOLEH DIEDIT:
- app/lowongan-diluar/
- app/rekrutmen-kerjasama/
- modules/lowongan-diluar/
- modules/rekrutmen-kerjasama/
- hooks/lowongan/
- hooks/rekrutmen/
- modules/admin/lowongan/      (ganti mock → terstruktur)
- modules/admin/rekrutmen/     (ganti mock → terstruktur)
- hooks/admin/lowongan/
- hooks/admin/rekrutmen/
```

---

## Halaman yang Sudah Ada (Perlu Dilengkapi)

### User Pages

| Route | File | Status | Yang Perlu Dilakukan |
|---|---|---|---|
| `/lowongan-diluar` | `app/lowongan-diluar/page.tsx` | ✅ Ada | Pastikan search + filter bekerja, gunakan mock data terstruktur |
| `/lowongan-diluar/detail/[id]` | `app/lowongan-diluar/detail/[id]/page.tsx` | ✅ Ada | Lengkapi: deskripsi, requirements, benefit, tombol Lamar |
| `/lowongan-diluar/apply/[id]` | `app/lowongan-diluar/apply/[id]/page.tsx` | ✅ Ada | Lengkapi: form lamaran (nama, email, CV, surat) + validasi |
| `/lowongan-diluar/apply/success` | `app/lowongan-diluar/apply/success/page.tsx` | ✅ Ada | Cek tampilan sukses |
| `/lowongan-diluar/riwayat` | `app/lowongan-diluar/riwayat/page.tsx` | ✅ Ada | Lengkapi: list lamaran saya + status (pending/reviewed/accepted/rejected) |
| `/lowongan-diluar/riwayat/detail/[id]` | `app/lowongan-diluar/riwayat/detail/[id]/page.tsx` | ✅ Ada | Detail status lamaran + info wawancara jika ada |
| `/rekrutmen-kerjasama` | `app/rekrutmen-kerjasama/page.tsx` | ✅ Ada | Lengkapi: list perusahaan mitra + filter negara |

### Admin Pages

| Route | File | Status | Yang Perlu Dilakukan |
|---|---|---|---|
| `/admin/lowongan` | `app/admin/lowongan/page.tsx` | ✅ Ada | Ganti mock data dengan mock terstruktur (sesuai type) |
| `/admin/lowongan/[id]` | `app/admin/lowongan/[id]/page.tsx` | ✅ Ada | Detail + list pelamar |
| `/admin/rekrutmen` | `app/admin/rekrutmen/page.tsx` | ✅ Ada | Ganti mock data dengan mock terstruktur |
| `/admin/rekrutmen/[id]` | `app/admin/rekrutmen/[id]/page.tsx` | ✅ Ada | Detail perusahaan mitra |
| `/admin/lamaran` | `app/admin/lamaran/page.tsx` | ✅ Ada | Ini masih stub — buat full module |

---

## Halaman yang Perlu Dibuat dari Scratch

Tidak ada — semua route sudah ada. Fokus pada melengkapi & memperbaiki yang sudah ada.

---

## Pattern User Page (WAJIB IKUTI)

```tsx
// app/lowongan-diluar/page.tsx — CONTOH PATTERN
import { Metadata, NextPage } from 'next';
import { LayoutFooter } from '@/components/footer';
import { BaseLayout } from '@/components/layouts/base/section';
import { LowonganModule } from '@/modules/lowongan-diluar';

export const metadata: Metadata = {
  title: 'Lowongan Kerja Luar Negeri | KerjaDiluar',
  description: 'Temukan lowongan kerja di Jepang dan Korea Selatan.',
};

const LowonganPage: NextPage = () => {
  return (
    <BaseLayout title="Lowongan">
      <LowonganModule />
      <LayoutFooter />
    </BaseLayout>
  );
};

export default LowonganPage;
```

> `BaseLayout` sudah include **Navbar** otomatis. Kamu **tidak perlu** tambah Navbar manual.
> `LayoutFooter` adalah footer. **Selalu tambahkan** di akhir setiap halaman user.

---

## Pattern Module (UI Component)

```tsx
// modules/lowongan-diluar/module.tsx
'use client';
import React, { useState } from 'react';
import { useLowongan } from '@/hooks/lowongan/hook';

export const LowonganModule = () => {
  const [search, setSearch] = useState('');
  const { data, isLoading, error } = useLowongan({ search });

  if (isLoading) return <LowonganSkeleton />;
  if (error) return <ErrorState />;

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Search bar */}
      {/* Filter tabs */}
      {/* Grid lowongan */}
    </div>
  );
};

// Loading skeleton — wajib ada
const LowonganSkeleton = () => (
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 animate-pulse">
    {[1,2,3,4,5,6].map(i => (
      <div key={i} className="h-48 bg-gray-200 rounded-xl" />
    ))}
  </div>
);
```

---

## Pattern Hook (Data Layer)

### `hooks/lowongan/type.d.ts`
```ts
export type TLowongan = {
  id: string;
  judul: string;
  perusahaan: string;
  logoPerusahaan?: string;
  negara: 'JP' | 'KR';
  kota: string;
  gajiMin: number;
  gajiMax: number;
  mataUang: 'JPY' | 'KRW';
  tipeKontrak: 'full-time' | 'contract';
  status: 'open' | 'closed';
  deskripsi: string;
  deskripsiLengkap?: string;
  tanggungjawab: string[];
  kualifikasi: string[];
  benefit: string[];
  deadline: string; // ISO date string
  kategori: string;
  createdAt: string;
};

export type TLamaran = {
  id: string;
  lowonganId: string;
  lowongan: Pick<TLowongan, 'judul' | 'perusahaan' | 'negara'>;
  namaLengkap: string;
  email: string;
  nomorTelepon: string;
  cvFileName: string;
  portfolioLink?: string;
  suratLamaranFileName?: string;
  status: 'pending' | 'reviewed' | 'accepted' | 'rejected';
  catatanAdmin?: string;
  createdAt: string;
};

export type TLowonganFilters = {
  search?: string;
  negara?: 'JP' | 'KR';
  tipeKontrak?: string;
  status?: string;
  page?: number;
  limit?: number;
};
```

### `hooks/lowongan/constant.ts`
```ts
import { TLowongan, TLamaran } from './type.d';

export const MOCK_LOWONGAN: TLowongan[] = [
  {
    id: 'low-001',
    judul: 'Software Engineer - Tokyo',
    perusahaan: 'Toyota Motor Corporation',
    negara: 'JP',
    kota: 'Tokyo',
    gajiMin: 300000,
    gajiMax: 400000,
    mataUang: 'JPY',
    tipeKontrak: 'full-time',
    status: 'open',
    deskripsi: 'Bergabung sebagai Software Engineer di Toyota...',
    deskripsiLengkap: 'Deskripsi lengkap...',
    tanggungjawab: ['Develop sistem otomotif', 'Code review', 'Testing'],
    kualifikasi: ['S1 Informatika', 'Bahasa Jepang N3', '2 tahun pengalaman'],
    benefit: ['Asuransi kesehatan', 'Tunjangan perumahan', 'Bonus tahunan'],
    deadline: '2026-06-30T00:00:00Z',
    kategori: 'teknologi',
    createdAt: '2026-03-01T00:00:00Z',
  },
  // tambah 4-5 data lagi dengan variasi negara, tipe, status
];

export const MOCK_LAMARAN: TLamaran[] = [
  {
    id: 'lam-001',
    lowonganId: 'low-001',
    lowongan: { judul: 'Software Engineer - Tokyo', perusahaan: 'Toyota Motor Corporation', negara: 'JP' },
    namaLengkap: 'Ahmad Rizki',
    email: 'ahmad@email.com',
    nomorTelepon: '081234567890',
    cvFileName: 'cv-ahmad-rizki.pdf',
    status: 'pending',
    createdAt: '2026-04-01T00:00:00Z',
  },
];
```

### `hooks/lowongan/request.ts`
```ts
import { MOCK_LOWONGAN, MOCK_LAMARAN } from './constant';
import { TLowongan, TLamaran, TLowonganFilters } from './type.d';

// Simulasi loading 500ms — wajib untuk semua fungsi
export async function getLowongan(filters?: TLowonganFilters): Promise<TLowongan[]> {
  return new Promise((resolve) => {
    setTimeout(() => {
      let data = [...MOCK_LOWONGAN];
      if (filters?.search) {
        data = data.filter(l =>
          l.judul.toLowerCase().includes(filters.search!.toLowerCase()) ||
          l.perusahaan.toLowerCase().includes(filters.search!.toLowerCase())
        );
      }
      if (filters?.negara) data = data.filter(l => l.negara === filters.negara);
      if (filters?.status) data = data.filter(l => l.status === filters.status);
      resolve(data);
    }, 500);
  });
}

export async function getLowonganById(id: string): Promise<TLowongan | null> {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(MOCK_LOWONGAN.find(l => l.id === id) ?? null);
    }, 500);
  });
}

export async function getMyLamaran(): Promise<TLamaran[]> {
  return new Promise((resolve) => {
    setTimeout(() => resolve(MOCK_LAMARAN), 500);
  });
}

export async function submitLamaran(data: Partial<TLamaran>): Promise<{ success: boolean }> {
  return new Promise((resolve) => {
    setTimeout(() => resolve({ success: true }), 500);
  });
}
```

### `hooks/lowongan/hook.ts`
```ts
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getLowongan, getLowonganById, getMyLamaran, submitLamaran } from './request';
import { TLowonganFilters } from './type.d';

export const useLowongan = (filters?: TLowonganFilters) =>
  useQuery({
    queryKey: ['lowongan', filters],
    queryFn: () => getLowongan(filters),
  });

export const useLowonganDetail = (id: string) =>
  useQuery({
    queryKey: ['lowongan', id],
    queryFn: () => getLowonganById(id),
    enabled: !!id,
  });

export const useMyLamaran = () =>
  useQuery({
    queryKey: ['lamaran', 'mine'],
    queryFn: getMyLamaran,
  });

export const useSubmitLamaran = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: submitLamaran,
    onSuccess: () => qc.invalidateQueries({ queryKey: ['lamaran'] }),
  });
};
```

### `hooks/lowongan/index.ts`
```ts
export * from './type.d';
export * from './hook';
```

---

## Admin Module — Yang Perlu Diperbaiki

Admin module untuk Lowongan & Rekrutmen sudah ada tapi pakai type berbeda. Sesuaikan type di `hooks/admin/lowongan/type.d.ts` agar **sama persis** dengan type user:

```ts
// hooks/admin/lowongan/type.d.ts — sesuaikan ini
export type TLowongan = {
  id: string;
  judul: string;        // ← sebelumnya 'title', ubah ke 'judul'
  perusahaan: string;   // ← sebelumnya 'company'
  negara: 'JP' | 'KR'; // ← sebelumnya Country type
  kota: string;
  gajiMin: number;
  gajiMax: number;
  mataUang: 'JPY' | 'KRW';
  tipeKontrak: 'full-time' | 'contract';
  status: 'open' | 'closed';
  // ... sama dengan user type
};
```

> **Kenapa penting?** Nanti waktu lead ganti mock → real API, type user dan admin harus sama supaya tidak perlu refactor dua kali.

---

## Admin Lamaran Module (Buat dari Stub)

`modules/admin/lamaran/module.tsx` masih kosong (hanya EmptyState). Buat full module:

**Yang harus ada:**
- Tabel daftar semua lamaran
- Kolom: Nama Pelamar, Lowongan, Perusahaan, Tanggal Lamar, Status
- Filter: status (pending/reviewed/accepted/rejected), negara
- Action per baris: Lihat Detail, Update Status, Download CV
- Badge warna per status: pending=kuning, reviewed=biru, accepted=hijau, rejected=merah

---

## Checklist Sebelum PR

- [ ] `yarn build` tidak error
- [ ] Semua halaman ada loading skeleton (animate-pulse)
- [ ] Semua halaman ada empty state jika data kosong
- [ ] Filter & search berfungsi di mock data
- [ ] Responsive: mobile (1 col), tablet (2 col), desktop (3-4 col)
- [ ] Tidak ada console.error
- [ ] Type sudah dipakai, tidak ada `any`
- [ ] Tidak ada file dari luar scope yang diedit

---

## Cara Submit PR

```bash
git add .
git commit -m "feat(lowongan): complete lowongan & rekrutmen user pages and admin modules"
git push origin intern/1-lowongan-rekrutmen
# Buat PR di GitHub: intern/1-lowongan-rekrutmen → development
# Tag lead untuk review
```
