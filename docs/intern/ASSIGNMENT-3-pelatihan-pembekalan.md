# ASSIGNMENT Intern 3 — Pelatihan, Program Persiapan & Pembekalan

**Branch:** `intern/3-pelatihan-pembekalan`
**Base dari:** `production`
**PR target:** `development`

---

## Modul yang Dikerjakan

1. **Pelatihan** — user browse & ikut pelatihan (Bahasa, Budaya, CV, Interview)
2. **Program Persiapan** — program upgrade diri sebelum & sesudah pelatihan
3. **Pembekalan** — modul wajib sebelum berangkat ke LN (pipeline step 8)

---

## Setup

```bash
git clone [repo-url]
cd fe-kerjadiluar
git checkout intern/3-pelatihan-pembekalan
yarn install
yarn dev
```

Buat file `.env.local`:
```env
NEXTAUTH_SECRET=dev-secret-kerjadiluar
NEXTAUTH_URL=http://localhost:4200
```

---

## Aturan Wajib

```
❌ JANGAN SENTUH:
- prisma/schema.prisma
- app/api/
- middleware.ts, next.config.js, tailwind.config.js
- components/layouts/, store/, context/
- app/lowongan-diluar/ (Intern 1)
- app/komunitas/       (Intern 2)

✅ BOLEH DIEDIT:
- app/pelatihan/
- app/program-persiapan/
- app/studi-ku/              (ini halaman Pembekalan user)
- modules/pelatihan/
- modules/program-persiapan/
- modules/studi-ku/          (pembekalan)
- hooks/pelatihan/
- hooks/program-persiapan/
- hooks/pembekalan/
- modules/admin/pelatihan/
- modules/admin/program-persiapan/
- modules/admin/pembekalan/
- hooks/admin/pelatihan/
- hooks/admin/program-persiapan/
- hooks/admin/pembekalan/
```

---

## Halaman yang Sudah Ada (Perlu Dilengkapi)

| Route | File | Status | Yang Perlu Dilakukan |
|---|---|---|---|
| `/pelatihan` | `app/pelatihan/page.tsx` | ✅ Ada | Sudah bagus, pastikan filter & search berfungsi dengan mock terstruktur |
| `/pelatihan/[id]` | `app/pelatihan/[id]/page.tsx` | ✅ Ada | Lengkapi: detail lengkap, instruktur, jadwal, daftar modul |
| `/pelatihan/[id]/daftar` | `app/pelatihan/[id]/daftar/page.tsx` | ✅ Ada | Lengkapi: form pendaftaran + validasi |
| `/pelatihan/[id]/daftar/sukses` | `app/pelatihan/[id]/daftar/sukses/page.tsx` | ✅ Ada | Cek tampilan sukses |
| `/program-persiapan` | `app/program-persiapan/page.tsx` | ✅ Ada | Lengkapi: filter kategori, level, gratis/berbayar |
| `/program-persiapan/[id]` | `app/program-persiapan/[id]/page.tsx` | ✅ Ada | Lengkapi: deskripsi, modul, daftar |
| `/program-persiapan/[id]/daftar` | `app/program-persiapan/[id]/daftar/page.tsx` | ✅ Ada | Lengkapi: form + validasi |
| `/program-persiapan/[id]/daftar/sukses` | `app/program-persiapan/[id]/daftar/sukses/page.tsx` | ✅ Ada | Cek tampilan sukses |
| `/studi-ku` | `app/studi-ku/page.tsx` | ✅ Ada | **Ini halaman Pembekalan** — lengkapi modul, progress tracker |

---

## Halaman yang Perlu Dibuat dari Scratch

Semua route sudah ada. Fokus melengkapi konten & mengganti mock data dengan mock terstruktur.

---

## Pattern User Page

```tsx
// app/pelatihan/page.tsx
import { Metadata, NextPage } from 'next';
import { LayoutFooter } from '@/components/footer';
import { BaseLayout } from '@/components/layouts/base/section';
import { PelatihanModule } from '@/modules/pelatihan';

export const metadata: Metadata = {
  title: 'Pelatihan Kerja Luar Negeri | KerjaDiluar',
  description: 'Ikuti pelatihan bahasa, budaya kerja, dan keterampilan untuk bekerja di Jepang & Korea.',
};

const PelatihanPage: NextPage = () => {
  return (
    <BaseLayout title="Pelatihan">
      <PelatihanModule />
      <LayoutFooter />
    </BaseLayout>
  );
};

export default PelatihanPage;
```

---

## Mock Data Structure

### `hooks/pelatihan/type.d.ts`
```ts
export type TPelatihan = {
  id: string;
  nama: string;
  kategori: 'bahasa-jepang' | 'bahasa-korea' | 'budaya-kerja' | 'cv-resume' | 'interview' | 'portofolio';
  level: 'beginner' | 'intermediate' | 'advanced';
  instruktur: string;
  durasi: string;       // contoh: '8 minggu'
  jadwal: string;       // contoh: 'Senin & Rabu 19:00 WIB'
  kapasitas: number;
  pesertaTerdaftar: number;
  harga: number;        // 0 = gratis
  isFree: boolean;
  thumbnail?: string;
  deskripsi: string;
  modul: TPelatihanModul[];
  status: 'draft' | 'published' | 'archived';
  createdAt: string;
};

export type TPelatihanModul = {
  id: string;
  judul: string;
  deskripsi: string;
  durasi: string;       // contoh: '2 jam'
  urutan: number;
};

export type TPelatihanPeserta = {
  id: string;
  pelatihanId: string;
  pelatihanNama: string;
  progress: number;     // 0-100 (persen)
  statusModul: { modulId: string; selesai: boolean }[];
  nilaiAkhir?: number;
  sertifikatUrl?: string;
  enrolledAt: string;
};

export type TPelatihanFilters = {
  search?: string;
  kategori?: string;
  level?: string;
  isFree?: boolean;
  page?: number;
};
```

### `hooks/pembekalan/type.d.ts`
```ts
export type TPembekalan = {
  id: string;
  nama: string;
  deskripsi: string;
  modul: TPembekalanModul[];
  isWajib: boolean;
  createdAt: string;
};

export type TPembekalanModul = {
  id: string;
  judul: string;
  deskripsi: string;
  konten: string;       // teks panduan atau URL video
  urutan: number;
  isRequired: boolean;
};

export type TPembekalanProgress = {
  modulId: string;
  selesai: boolean;
  selesaiAt?: string;
};

// Status keseluruhan pembekalan user
export type TStatusPembekalan = {
  totalModul: number;
  modulSelesai: number;
  persenSelesai: number;   // 0-100
  sudahLulus: boolean;
  sertifikatUrl?: string;
  checklistKeberangkatan: TChecklistItem[];
};

export type TChecklistItem = {
  id: string;
  label: string;
  checked: boolean;
  kategori: 'dokumen' | 'kesehatan' | 'keuangan' | 'lainnya';
};
```

---

## Detail Tiap Halaman

### `/pelatihan` — Browse Pelatihan
- Stats bar atas: jumlah pelatihan aktif, total peserta, tingkat kelulusan, rating
- Search bar
- Filter tabs: Semua | Bahasa Jepang | Bahasa Korea | Budaya Kerja | CV & Resume | Interview
- Toggle "Gratis Saja"
- Grid card pelatihan (3 kolom desktop / 2 tablet / 1 mobile)
- Card berisi: thumbnail, kategori badge, nama, instruktur, durasi, harga/gratis, kapasitas tersisa

### `/pelatihan/[id]` — Detail Pelatihan
- Hero: thumbnail besar + judul + badge kategori
- Info sidebar: instruktur, durasi, jadwal, kapasitas, harga
- Daftar modul (accordion)
- Tombol "Daftar Sekarang" (jika belum daftar) atau "Lanjutkan" (jika sudah)
- Progress bar jika sudah terdaftar

### `/studi-ku` — Pembekalan (Wajib Sebelum Berangkat)
- Header: "Pembekalan Keberangkatan" + progress ring (% selesai)
- List modul pembekalan (4 modul wajib):
  1. Orientasi Perusahaan
  2. Etika Kerja di LN
  3. K3 Safety & Keselamatan Kerja
  4. Hak & Kewajiban Pekerja Migran
- Tiap modul: judul, deskripsi, tombol "Mulai" / badge "Selesai ✓"
- Checklist Keberangkatan (di bawah modul):
  ```
  Dokumen:
  ☐ Paspor (valid min. 2 tahun)
  ☐ Visa kerja approved
  ☐ Kontrak kerja LN (sudah tanda tangan)
  ☐ Sertifikat bahasa
  Kesehatan:
  ☐ Surat keterangan sehat
  ☐ Asuransi aktif
  Keuangan:
  ☐ Tiket pesawat sudah booking
  ☐ Dana darurat (min. 1 juta)
  ```
- Tombol centang tiap item (state local)
- Sertifikat Pembekalan muncul setelah semua modul selesai

### Admin `/admin/pelatihan` — CRUD Pelatihan
- Tabel: nama, kategori, instruktur, peserta terdaftar, status, aksi
- Form tambah/edit: nama, kategori, level, instruktur, durasi, jadwal, kapasitas, harga, deskripsi, modul (dynamic list)
- Konfirmasi hapus

### Admin `/admin/program-persiapan` — CRUD Program
- Tabel: nama, kategori, level, pendaftar, status, aksi
- Form: nama, deskripsi, durasi, kategori, level, harga, thumbnail

### Admin `/admin/pembekalan` — Kelola Modul Pembekalan
- List modul pembekalan + urutan drag (cukup tombol Up/Down)
- Form: judul, deskripsi, konten
- Toggle isRequired per modul

---

## Checklist Sebelum PR

- [ ] `yarn build` tidak error
- [ ] Progress tracker di `/studi-ku` berfungsi (klik modul → update progress)
- [ ] Checklist keberangkatan bisa dicentang (state lokal)
- [ ] Filter pelatihan berfungsi
- [ ] Loading skeleton semua halaman
- [ ] Empty state semua halaman
- [ ] Responsive
- [ ] Tidak ada `any` type

---

## Cara Submit PR

```bash
git add .
git commit -m "feat(pelatihan): complete pelatihan, program-persiapan, pembekalan pages"
git push origin intern/3-pelatihan-pembekalan
# Buat PR: intern/3-pelatihan-pembekalan → development
```
