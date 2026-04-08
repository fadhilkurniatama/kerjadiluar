# ASSIGNMENT Intern 4 — Tes & Sertifikasi + Wawancara

**Branch:** `intern/4-tes-wawancara`
**Base dari:** `production`
**PR target:** `development`

---

## Modul yang Dikerjakan

1. **Tes & Sertifikasi** — user daftar tes, lihat jadwal, lihat hasil, download sertifikat
2. **Wawancara** — user lihat jadwal wawancara, konfirmasi hadir, lihat hasil

---

## Setup

```bash
git clone [repo-url]
cd fe-kerjadiluar
git checkout intern/4-tes-wawancara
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
- Modul milik intern lain (lowongan, pelatihan, komunitas, visa, kontrak)

✅ BOLEH DIEDIT:
- app/tes-sertifikasi/
- app/wawancara-persetujuan/
- modules/tes-sertifikasi/
- modules/wawancara-persetujuan/
- hooks/tes-sertifikasi/
- hooks/wawancara/
- modules/admin/tes-sertifikasi/
- modules/admin/wawancara/
- hooks/admin/tes-sertifikasi/
- hooks/admin/wawancara/
```

---

## Halaman yang Sudah Ada (Perlu Dilengkapi)

| Route | File | Status | Yang Perlu Dilakukan |
|---|---|---|---|
| `/tes-sertifikasi` | `app/tes-sertifikasi/page.tsx` | ✅ Ada | Lengkapi: list tes tersedia, jadwal, status tiap tes |
| `/wawancara-persetujuan` | `app/wawancara-persetujuan/page.tsx` | ✅ Ada | Lengkapi: list wawancara terjadwal user |
| `/wawancara-persetujuan/[id]` | `app/wawancara-persetujuan/[id]/page.tsx` | ✅ Ada | Detail wawancara: info lengkap + tombol konfirmasi |
| `/wawancara-persetujuan/[id]/konfirmasi` | `app/wawancara-persetujuan/[id]/konfirmasi/page.tsx` | ✅ Ada | Form konfirmasi kehadiran |

---

## Halaman yang Perlu Dibuat dari Scratch

| Route | File yang Dibuat | Deskripsi |
|---|---|---|
| `/tes-sertifikasi/[id]` | `app/tes-sertifikasi/[id]/page.tsx` | Detail tes: info, jadwal, daftar |
| `/tes-sertifikasi/hasil` | `app/tes-sertifikasi/hasil/page.tsx` | Riwayat hasil tes + download sertifikat |

---

## Pattern User Page

```tsx
// app/tes-sertifikasi/page.tsx
import { Metadata, NextPage } from 'next';
import { LayoutFooter } from '@/components/footer';
import { BaseLayout } from '@/components/layouts/base/section';
import { TesSertifikasiModule } from '@/modules/tes-sertifikasi';

export const metadata: Metadata = {
  title: 'Tes & Sertifikasi | KerjaDiluar',
  description: 'Ikuti tes sertifikasi untuk membuktikan kemampuanmu.',
};

const TesPage: NextPage = () => {
  return (
    <BaseLayout title="Tes & Sertifikasi">
      <TesSertifikasiModule />
      <LayoutFooter />
    </BaseLayout>
  );
};

export default TesPage;
```

---

## Mock Data Structure

### `hooks/tes-sertifikasi/type.d.ts`
```ts
export type TTesSertifikasi = {
  id: string;
  nama: string;
  tipe: 'bahasa' | 'teknis' | 'keahlian';
  negara: 'JP' | 'KR' | 'umum';
  level: 'N5' | 'N4' | 'N3' | 'N2' | 'N1' | 'TOPIK-1' | 'TOPIK-2' | 'dasar' | 'menengah';
  deskripsi: string;
  durasi: number;         // menit
  nilaiLulus: number;     // contoh: 70 (dari 100)
  harga: number;          // 0 = gratis
  jadwal: TJadwalTes[];
  isWajib: boolean;       // tes wajib untuk lanjut ke tahap berikutnya
  status: 'draft' | 'published' | 'archived';
};

export type TJadwalTes = {
  id: string;
  tesId: string;
  tanggal: string;        // ISO date
  waktu: string;          // '09:00'
  lokasi: string;         // 'Online - Zoom' atau nama kota
  kapasitas: number;
  terdaftar: number;
  status: 'open' | 'full' | 'closed';
};

export type TTesPeserta = {
  id: string;
  tesId: string;
  tesNama: string;
  tesNegara: 'JP' | 'KR' | 'umum';
  jadwalId: string;
  tanggalTes: string;
  nilai?: number;
  lulus?: boolean;
  sertifikatUrl?: string;
  status: 'registered' | 'completed' | 'failed';
  takenAt?: string;
};

export type TTesFilters = {
  search?: string;
  tipe?: string;
  negara?: string;
  isWajib?: boolean;
};
```

### `hooks/wawancara/type.d.ts`
```ts
export type TWawancara = {
  id: string;
  lamaranId: string;
  lowonganJudul: string;
  perusahaan: string;
  negara: 'JP' | 'KR';
  tanggal: string;        // ISO date
  waktu: string;          // '10:00'
  tipe: 'online' | 'offline';
  lokasi?: string;        // untuk offline
  linkZoom?: string;      // untuk online — hanya muncul jika statusUser = 'approved'
  pewawancara?: string;
  statusUser: 'waiting' | 'approved' | 'rejected';
  hasil?: 'passed' | 'failed' | 'pending';
  catatanAdmin?: string;
  createdAt: string;
};

// Untuk admin
export type TWawancaraAdmin = TWawancara & {
  pesertaNama: string;
  pesertaEmail: string;
};

export type TWawancaraFilters = {
  search?: string;
  status?: string;
  negara?: string;
  tanggalDari?: string;
  tanggalSampai?: string;
  page?: number;
};
```

---

## Detail Tiap Halaman

### `/tes-sertifikasi` — List Tes Tersedia
- Header: "Tes & Sertifikasi" + deskripsi singkat
- Tabs: Semua | Bahasa Jepang | Bahasa Korea | Umum
- Filter: Wajib saja | Berbayar/Gratis
- Card tiap tes: nama, tipe, level, durasi, jadwal terdekat, badge Wajib/Opsional, harga, tombol Daftar
- Section bawah: "Sertifikat Saya" — daftar sertifikat yang sudah dimiliki user

### `/tes-sertifikasi/[id]` — Detail Tes
- Info tes: nama, deskripsi, durasi, nilai lulus, jumlah soal
- Daftar jadwal tersedia (tabel: tanggal, waktu, lokasi, sisa kapasitas, tombol daftar)
- Riwayat percobaan user (jika pernah ikut tes ini)

### `/tes-sertifikasi/hasil` — Riwayat Hasil
- List semua tes yang pernah diikuti user
- Kolom: nama tes, tanggal, nilai, status (lulus/gagal), sertifikat
- Tombol download sertifikat (jika lulus)
- Badge lulus = hijau, gagal = merah

### `/wawancara-persetujuan` — List Wawancara
- List semua jadwal wawancara user
- Tiap item: nama lowongan, perusahaan, tanggal, waktu, tipe (online/offline)
- Status badge: Menunggu Konfirmasi | Dikonfirmasi | Selesai | Ditolak
- Tombol "Konfirmasi Hadir" jika statusUser = 'waiting'
- Tombol "Lihat Link Zoom" jika statusUser = 'approved' dan tipe = 'online'

### `/wawancara-persetujuan/[id]` — Detail Wawancara
- Info lengkap: lowongan, perusahaan, tanggal, waktu, tipe, lokasi/link
- Status saat ini
- Tombol konfirmasi (jika belum konfirmasi)
- Hasil wawancara (passed/failed/pending) jika sudah selesai
- Catatan dari admin (jika ada)

### `/wawancara-persetujuan/[id]/konfirmasi` — Konfirmasi Hadir
- Form: pilih "Hadir" atau "Tidak Bisa Hadir (Reschedule)"
- Jika tidak bisa: input alasan + pilih jadwal alternatif
- Tombol submit
- Redirect ke `/wawancara-persetujuan` setelah submit

### Admin `/admin/tes-sertifikasi` — CRUD Tes
- Tabel: nama, tipe, level, jadwal aktif, status, aksi
- Form: nama, tipe, negara, level, deskripsi, durasi, nilai lulus, harga
- Sub-form jadwal: tambah/hapus jadwal per tes
- Tab "Hasil Tes": tabel siapa saja yang sudah tes, nilai, status

### Admin `/admin/wawancara` — Kelola Wawancara
- Tabel: peserta, lowongan, perusahaan, tanggal, tipe, statusUser, hasil, aksi
- Tombol "Tambah Jadwal Wawancara": input peserta (dari lamaranId), tanggal, waktu, tipe, link
- Aksi per baris: Update hasil (passed/failed), beri catatan, reschedule
- Filter: status, tanggal, negara

---

## Logika Penting

### Link Zoom Tersembunyi
Sesuai spec: `linkZoom` hanya boleh tampil di UI user jika `statusUser === 'approved'`:
```tsx
{wawancara.statusUser === 'approved' && wawancara.tipe === 'online' && (
  <a href={wawancara.linkZoom} target="_blank" className="btn-primary">
    Buka Link Zoom
  </a>
)}
```

### Status Flow Wawancara
```
waiting → user konfirmasi hadir → approved
waiting → user minta reschedule → admin jadwalkan ulang
approved → wawancara selesai → admin update hasil: passed / failed
```

---

## Checklist Sebelum PR

- [ ] `yarn build` tidak error
- [ ] Link Zoom hanya muncul jika statusUser = 'approved'
- [ ] Konfirmasi kehadiran berfungsi (update state di mock)
- [ ] Download sertifikat (bisa link dummy)
- [ ] Loading skeleton semua halaman
- [ ] Empty state semua halaman
- [ ] Responsive
- [ ] Tidak ada `any` type

---

## Cara Submit PR

```bash
git add .
git commit -m "feat(tes-wawancara): complete tes sertifikasi and wawancara pages"
git push origin intern/4-tes-wawancara
# Buat PR: intern/4-tes-wawancara → development
```

---

## Koordinasi dengan Intern Lain

- **Intern 1** buat Lamaran → Wawancara terhubung ke Lamaran via `lamaranId`
- **Intern 2** buat Matching → setelah approved, admin buat jadwal wawancara (modul kamu)
