# ASSIGNMENT Intern 6 — Kontrak, Pembiayaan & Paket

**Branch:** `intern/6-kontrak-pembiayaan`
**Base dari:** `production`
**PR target:** `development`

---

## Modul yang Dikerjakan

1. **Kontrak** — user lihat & kelola kontrak program + kontrak kerja LN
2. **Pembiayaan** — user ajukan cicilan/beasiswa/sponsor
3. **Paket & Pembayaran** — user pilih & upgrade paket layanan

---

## Setup

```bash
git clone [repo-url]
cd fe-kerjadiluar
git checkout intern/6-kontrak-pembiayaan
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
- Modul milik intern lain

✅ BOLEH DIEDIT:
- app/pembiayaan/
- app/pilihan-paket/
- modules/pembiayaan/
- modules/pilihan-paket/
- hooks/pembiayaan/
- hooks/paket/
- modules/admin/kontrak/
- modules/admin/pembiayaan/
- modules/admin/paket/
- hooks/admin/kontrak/
- hooks/admin/pembiayaan/
- hooks/admin/paket/
```

> Catatan: halaman user `/kontrak` belum ada routenya. Kamu perlu buat.

---

## Halaman yang Sudah Ada (Perlu Dilengkapi)

| Route | File | Status | Yang Perlu Dilakukan |
|---|---|---|---|
| `/pembiayaan` | `app/pembiayaan/page.tsx` | ✅ Ada | Lengkapi: list skema + status pengajuan user |
| `/pembiayaan/[schemeId]/ajukan` | `app/pembiayaan/[schemeId]/ajukan/page.tsx` | ✅ Ada | Lengkapi: form pengajuan + validasi |
| `/pembiayaan/[schemeId]/ajukan/sukses` | `app/pembiayaan/[schemeId]/ajukan/sukses/page.tsx` | ✅ Ada | Cek tampilan sukses |
| `/pilihan-paket` | `app/pilihan-paket/page.tsx` | ✅ Ada | Lengkapi: tabel perbandingan fitur per paket, CTA pilih |

---

## Halaman yang Perlu Dibuat dari Scratch

| Route | File yang Dibuat | Deskripsi |
|---|---|---|
| `/kontrak` | `app/kontrak/page.tsx` | List semua kontrak user (program + kerja LN) |
| `/kontrak/[id]` | `app/kontrak/[id]/page.tsx` | Detail kontrak: isi, status, tombol download PDF |

---

## Pattern User Page

```tsx
// app/kontrak/page.tsx
import { Metadata, NextPage } from 'next';
import { LayoutFooter } from '@/components/footer';
import { BaseLayout } from '@/components/layouts/base/section';
import { KontrakModule } from '@/modules/kontrak';

export const metadata: Metadata = {
  title: 'Kontrak Saya | KerjaDiluar',
  description: 'Lihat dan kelola kontrak program dan kontrak kerja Anda.',
};

const KontrakPage: NextPage = () => {
  return (
    <BaseLayout title="Kontrak Saya">
      <KontrakModule />
      <LayoutFooter />
    </BaseLayout>
  );
};

export default KontrakPage;
```

---

## Mock Data Structure

### `hooks/kontrak/type.d.ts`
```ts
export type TKontrak = {
  id: string;
  tipe: 'program' | 'kerja-ln';
  judul: string;              // 'Kontrak Program KerjaDiluar' atau 'Kontrak Kerja PT Toyota Motor'
  perusahaan?: string;        // untuk kontrak kerja LN
  posisi?: string;            // untuk kontrak kerja LN
  durasi: string;             // '12 bulan'
  tanggalMulai: string;
  tanggalSelesai: string;
  gajiPerBulan?: number;      // untuk kontrak kerja LN
  mataUang?: 'JPY' | 'KRW';
  benefit?: string[];
  terms: string[];            // poin-poin isi kontrak
  status: 'draft' | 'in-review' | 'pending-signature' | 'active' | 'completed' | 'terminated';
  dokumenUrl?: string;        // link PDF kontrak
  createdAt: string;
  updatedAt: string;
};

export type TKontrakFilters = {
  tipe?: 'program' | 'kerja-ln';
  status?: string;
};
```

### `hooks/pembiayaan/type.d.ts`
```ts
export type TSkemaPembiayaan = {
  id: string;
  nama: string;
  tipe: 'cicilan' | 'beasiswa' | 'sponsor';
  deskripsi: string;
  syarat: string[];
  minJumlah: number;          // IDR
  maxJumlah: number;          // IDR
  bungaPerTahun?: number;     // % untuk cicilan, 0 untuk beasiswa
  tenorMaksimal?: number;     // bulan, untuk cicilan
  status: 'active' | 'inactive';
};

export type TPengajuanPembiayaan = {
  id: string;
  skemaId: string;
  skemaNama: string;
  skemaTipe: TSkemaPembiayaan['tipe'];
  jumlahDiajukan: number;
  tujuanPenggunaan: string;
  status: 'pending' | 'in-review' | 'approved' | 'rejected' | 'disbursed';
  catatanAdmin?: string;
  createdAt: string;
  updatedAt: string;
};
```

### `hooks/paket/type.d.ts`
```ts
export type TPaket = {
  id: string;
  nama: 'Starter' | 'Basic' | 'Premium' | 'Enterprise';
  hargaPerBulan: number;      // IDR, 0 = gratis
  hargaPerTahun: number;      // IDR
  warna: string;              // hex color untuk UI
  badge?: string;             // 'Paling Populer' | 'Terbaik'
  fitur: TPaketFitur[];
};

export type TPaketFitur = {
  nama: string;
  tersedia: boolean;
  deskripsi?: string;         // tooltip detail
};

// Paket aktif user
export type TPaketAktif = {
  paketId: string;
  paketNama: TPaket['nama'];
  berlakuSampai: string;
  autoRenew: boolean;
};
```

---

## Detail Tiap Halaman

### `/kontrak` — List Kontrak User
- Section "Kontrak Program" (dengan KerjaDiluar):
  - Card: judul, status, tanggal mulai-selesai, tombol "Lihat Detail"
  - Status badge: draft=abu, in-review=kuning, pending-signature=biru, active=hijau, completed=hijau-tua, terminated=merah

- Section "Kontrak Kerja LN" (dengan perusahaan):
  - Card serupa + info perusahaan, posisi, gaji

- Jika belum ada kontrak: empty state "Kontrak belum tersedia. Selesaikan proses seleksi terlebih dahulu."

### `/kontrak/[id]` — Detail Kontrak
- Header: judul + status badge
- Info: perusahaan (jika kerja LN), posisi, durasi, tanggal mulai-selesai
- Section "Gaji & Benefit" (jika kontrak kerja LN)
- Section "Isi Kontrak": list poin-poin terms
- Tombol "Download PDF Kontrak" (link dummy)
- Jika status = 'pending-signature': tampilkan CTA "Tanda Tangan Kontrak" (tombol, tidak perlu berfungsi penuh — cukup update status ke active di mock)

### `/pembiayaan` — Halaman Pembiayaan
**Dua section:**

**1. Skema Pembiayaan (info untuk semua)**
- Card per skema: nama, tipe badge (Cicilan/Beasiswa/Sponsor), deskripsi, syarat, bunga/tenor
- Tombol "Ajukan" → `/pembiayaan/[schemeId]/ajukan`
- Tipe card warna: Cicilan=biru, Beasiswa=hijau, Sponsor=ungu

**2. Pengajuan Saya (jika sudah pernah ajukan)**
- List pengajuan: skema, jumlah, tanggal, status
- Status badge: pending=kuning, approved=hijau, rejected=merah, disbursed=biru

### `/pembiayaan/[schemeId]/ajukan` — Form Pengajuan
- Info skema (readonly) di atas
- Form:
  - Jumlah yang diajukan (number, dalam range min-max)
  - Tujuan penggunaan (textarea)
  - Dokumen pendukung (input file — cukup simulasi, tidak perlu upload nyata)
- Validasi: jumlah wajib dalam range, tujuan wajib
- Submit → halaman sukses

### `/pilihan-paket` — Halaman Paket
- Tabel perbandingan 4 paket: Starter (Gratis) | Basic | Premium | Enterprise
- Kolom: fitur | ✓/✗ per paket
- Baris fitur: Jumlah Lowongan, Pelatihan Gratis, Matching Prioritas, Bantuan Visa, Customer Care, Komunitas Premium, dll
- Harga per paket (per bulan / per tahun dengan diskon)
- Badge "Paket Aktif" pada paket user saat ini
- Tombol "Pilih Paket" (simulasi, tidak perlu payment gateway — cukup tampilkan "Hubungi kami untuk upgrade")
- Atau: tombol → modal "Fitur ini dalam pengembangan"

### Admin `/admin/kontrak` — CRUD Kontrak
- Tab "Kontrak Program": list + tambah/edit kontrak program per peserta
- Tab "Kontrak Kerja LN": list kontrak kerja LN per peserta
- Tabel: peserta, perusahaan, status, tanggal mulai, aksi
- Form: pilih peserta, tipe, perusahaan, posisi, durasi, gaji, terms
- Update status kontrak

### Admin `/admin/pembiayaan` — Kelola Pengajuan
- Tab "Skema": CRUD skema pembiayaan (nama, tipe, syarat, min/max, bunga)
- Tab "Pengajuan": tabel pengajuan masuk, approve/reject + catatan

### Admin `/admin/paket` — Kelola Paket
- CRUD paket (nama, harga, fitur)
- Tab "Pelanggan": list user beserta paket aktif mereka

---

## Checklist Sebelum PR

- [ ] `yarn build` tidak error
- [ ] Halaman `/kontrak` dan `/kontrak/[id]` berhasil dibuat
- [ ] Tabel perbandingan paket jelas dan responsive
- [ ] Form pengajuan pembiayaan ada validasi
- [ ] Loading skeleton semua halaman
- [ ] Empty state semua halaman
- [ ] Tidak ada `any` type
- [ ] Responsive

---

## Cara Submit PR

```bash
git add .
git commit -m "feat(kontrak-pembiayaan): add kontrak pages, complete pembiayaan and paket"
git push origin intern/6-kontrak-pembiayaan
# Buat PR: intern/6-kontrak-pembiayaan → development
```
