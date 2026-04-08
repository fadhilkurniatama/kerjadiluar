# ASSIGNMENT Intern 5 — Visa, Akomodasi & Perjalanan Asuransi

**Branch:** `intern/5-visa-perjalanan`
**Base dari:** `production`
**PR target:** `development`

---

## Modul yang Dikerjakan

1. **Visa & Izin Tinggal** — user lihat info visa + status pengajuan
2. **Akomodasi** — user lihat & booking tempat tinggal di LN
3. **Perjalanan & Asuransi** — user lihat info tiket + asuransi aktif

---

## Setup

```bash
git clone [repo-url]
cd fe-kerjadiluar
git checkout intern/5-visa-perjalanan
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
- app/visa-izin-tinggal/
- app/pendampingan-tempat-tinggal/
- app/perjalanan-asuransi/
- modules/visa-izin-tinggal/
- modules/pendampingan-tempat-tinggal/
- modules/perjalanan-asuransi/
- hooks/visa/
- hooks/akomodasi/
- hooks/perjalanan/
- modules/admin/visa/
- modules/admin/akomodasi/
- modules/admin/perjalanan/
- hooks/admin/visa/
- hooks/admin/akomodasi/
- hooks/admin/perjalanan/
```

---

## Halaman yang Sudah Ada (Perlu Dilengkapi)

| Route | File | Status | Yang Perlu Dilakukan |
|---|---|---|---|
| `/visa-izin-tinggal` | `app/visa-izin-tinggal/page.tsx` | ✅ Ada | Lengkapi: info tipe visa, status pengajuan user, checklist |
| `/visa-izin-tinggal/[id]` | `app/visa-izin-tinggal/[id]/page.tsx` | ✅ Ada | Detail tipe visa: persyaratan, biaya, proses |
| `/visa-izin-tinggal/proses` | `app/visa-izin-tinggal/proses/page.tsx` | ✅ Ada | Status pengajuan visa user step-by-step |
| `/visa-izin-tinggal/sukses` | `app/visa-izin-tinggal/sukses/page.tsx` | ✅ Ada | Halaman visa approved |
| `/pendampingan-tempat-tinggal` | `app/pendampingan-tempat-tinggal/page.tsx` | ✅ Ada | Lengkapi: list opsi akomodasi + filter |
| `/pendampingan-tempat-tinggal/[id]` | `app/pendampingan-tempat-tinggal/[id]/page.tsx` | ✅ Ada | Detail akomodasi: fasilitas, biaya, ketersediaan, tombol booking |
| `/perjalanan-asuransi` | `app/perjalanan-asuransi/page.tsx` | ✅ Ada | Lengkapi: info tiket + info asuransi user |
| `/perjalanan-asuransi/detail/[id]` | `app/perjalanan-asuransi/detail/[id]/page.tsx` | ✅ Ada | Detail paket asuransi |
| `/perjalanan-asuransi/booking/[id]` | `app/perjalanan-asuransi/booking/[id]/page.tsx` | ✅ Ada | Form booking asuransi |
| `/perjalanan-asuransi/booking/success` | `app/perjalanan-asuransi/booking/success/page.tsx` | ✅ Ada | Sukses booking |
| `/perjalanan-asuransi/paket-booking/[id]` | `app/perjalanan-asuransi/paket-booking/[id]/page.tsx` | ✅ Ada | Booking paket perjalanan |
| `/perjalanan-asuransi/paket-booking/success` | `app/perjalanan-asuransi/paket-booking/success/page.tsx` | ✅ Ada | Sukses booking paket |

---

## Halaman yang Perlu Dibuat

Semua route sudah ada. Fokus melengkapi konten dengan mock data terstruktur.

---

## Pattern User Page

```tsx
// app/visa-izin-tinggal/page.tsx
import { Metadata, NextPage } from 'next';
import { LayoutFooter } from '@/components/footer';
import { BaseLayout } from '@/components/layouts/base/section';
import { VisaModule } from '@/modules/visa-izin-tinggal';

export const metadata: Metadata = {
  title: 'Visa & Izin Tinggal | KerjaDiluar',
  description: 'Informasi dan bantuan pengurusan visa kerja ke Jepang & Korea.',
};

const VisaPage: NextPage = () => {
  return (
    <BaseLayout title="Visa & Izin Tinggal">
      <VisaModule />
      <LayoutFooter />
    </BaseLayout>
  );
};

export default VisaPage;
```

---

## Mock Data Structure

### `hooks/visa/type.d.ts`
```ts
export type TInfoVisa = {
  id: string;
  tipeVisa: string;         // 'Engineer/Specialist', 'Specified Skilled Worker', dll
  negara: 'JP' | 'KR';
  deskripsi: string;
  persyaratan: string[];
  dokumenWajib: string[];
  biaya: number;            // dalam IDR
  estimasiProses: string;   // '3-4 minggu'
  validitasMaks: string;    // '3 tahun'
  catatan?: string;
};

export type TPengajuanVisa = {
  id: string;
  userId: string;
  tipeVisaId: string;
  tipeVisaNama: string;
  negara: 'JP' | 'KR';
  status: 'pending' | 'in-process' | 'approved' | 'rejected';
  stepSaatIni: number;      // 1-5
  steps: TVisaStep[];
  dokumen: TVisaDokumen[];
  catatanAdmin?: string;
  submittedAt: string;
  updatedAt: string;
};

export type TVisaStep = {
  step: number;
  label: string;
  status: 'done' | 'current' | 'pending';
  tanggal?: string;
};

export type TVisaDokumen = {
  id: string;
  nama: string;
  fileName: string;
  status: 'pending' | 'approved' | 'rejected';
  catatan?: string;
};
```

### `hooks/akomodasi/type.d.ts`
```ts
export type TAkomodasi = {
  id: string;
  nama: string;
  tipe: 'asrama' | 'share-house' | 'apartemen';
  negara: 'JP' | 'KR';
  kota: string;
  alamat: string;
  biayaPerBulan: number;
  mataUang: 'JPY' | 'KRW';
  isFree: boolean;
  fasilitas: string[];      // ['AC', 'Dapur', 'WiFi', 'Laundry', dll]
  kapasitas: number;
  unitTersedia: number;
  thumbnail?: string;
  foto: string[];
  jarak: string;            // jarak ke kantor/pusat kota
  status: 'active' | 'inactive' | 'full';
};

export type TBookingAkomodasi = {
  id: string;
  akomodasiId: string;
  akomodasiNama: string;
  tanggalMasuk: string;
  durasi: number;           // bulan
  totalBiaya: number;
  status: 'pending' | 'approved' | 'rejected' | 'active';
  createdAt: string;
};
```

### `hooks/perjalanan/type.d.ts`
```ts
export type TPerjalanan = {
  id: string;
  userId: string;
  rute: string;             // 'Jakarta → Tokyo'
  maskapai: string;
  tanggalBerangkat: string;
  nomorTiket?: string;
  status: 'planned' | 'booked' | 'departed' | 'arrived';
  estimasiBiaya: number;
  catatan?: string;
};

export type TAsuransi = {
  id: string;
  namaPackage: string;
  provider: string;
  coverage: string[];       // ['Kecelakaan', 'Kesehatan', 'PHK', dll]
  premiPerBulan: number;
  mataUang: 'JPY' | 'KRW' | 'IDR';
  berlakuSampai: string;
  status: 'active' | 'expired' | 'pending';
  dokumenUrl?: string;
};

export type TPaketPerjalanan = {
  id: string;
  nama: string;
  deskripsi: string;
  termasuk: string[];       // ['Tiket PP', 'Asuransi 1 tahun', 'Orientasi kedatangan']
  harga: number;
  mataUang: 'IDR';
  negara: 'JP' | 'KR';
};
```

---

## Detail Tiap Halaman

### `/visa-izin-tinggal` — Halaman Visa
**Dua section utama:**

**1. Info Tipe Visa (untuk semua user)**
- Tab: Jepang | Korea
- Card tiap tipe visa: nama, deskripsi singkat, estimasi proses, tombol "Lihat Detail"

**2. Status Pengajuan (hanya jika user sudah apply)**
- Progress bar 5 langkah:
  ```
  [1] Pengajuan Diterima → [2] Verifikasi Dokumen → [3] Proses di Kedutaan → [4] Keputusan → [5] Visa Diterima
  ```
- Step aktif highlight merah, selesai = hijau, belum = abu
- Daftar dokumen + status tiap dokumen (pending/approved/rejected)
- Catatan admin (jika ada)

### `/pendampingan-tempat-tinggal` — Akomodasi
- Filter: Jepang | Korea | Tipe (Asrama/Share House/Apartemen) | Gratis Saja
- Grid card akomodasi (3 kolom desktop / 1 mobile)
- Card: thumbnail, nama, tipe badge, kota, biaya per bulan, fasilitas icons, unit tersedia
- Badge "PENUH" jika unitTersedia = 0

### `/pendampingan-tempat-tinggal/[id]` — Detail Akomodasi
- Galeri foto (slideshow sederhana)
- Info: nama, tipe, alamat, kota, biaya, fasilitas
- Ketersediaan: unit tersisa
- Tombol "Ajukan Booking" → form: tanggal masuk, durasi (bulan) → submit → halaman sukses

### `/perjalanan-asuransi` — Halaman Utama
**Dua section:**

**1. Tiket Perjalanan**
- Info tiket user (jika sudah ada): rute, maskapai, tanggal, nomor tiket, status
- Jika belum ada: tampilkan "Tiket belum tersedia, tunggu konfirmasi admin"

**2. Asuransi**
- Asuransi aktif user: nama paket, provider, coverage, berlaku sampai
- Jika belum ada asuransi: tampilkan paket-paket tersedia (card grid)
- Tombol "Pilih Paket" → `/perjalanan-asuransi/paket-booking/[id]`

### Admin `/admin/visa` — Kelola Visa
- Tab 1 "Info Visa": CRUD tipe-tipe visa (nama, negara, persyaratan, biaya, estimasi)
- Tab 2 "Pengajuan": tabel pengajuan peserta, status, aksi update step & catatan

### Admin `/admin/akomodasi` — Kelola Akomodasi
- CRUD tempat tinggal (nama, tipe, negara, kota, biaya, fasilitas, kapasitas)
- Tab "Booking": list booking masuk dari peserta, approve/reject

### Admin `/admin/perjalanan` — Kelola Perjalanan
- Tab "Tiket": input/update info tiket per peserta
- Tab "Asuransi": CRUD paket asuransi + list peserta yang aktif paket tertentu

---

## Checklist Sebelum PR

- [ ] `yarn build` tidak error
- [ ] Progress bar visa ada 5 langkah dan styling benar
- [ ] Booking akomodasi berfungsi (form → sukses page)
- [ ] Loading skeleton semua halaman
- [ ] Empty state semua halaman
- [ ] Responsive
- [ ] Tidak ada `any` type

---

## Cara Submit PR

```bash
git add .
git commit -m "feat(visa-perjalanan): complete visa, akomodasi, perjalanan pages"
git push origin intern/5-visa-perjalanan
# Buat PR: intern/5-visa-perjalanan → development
```
