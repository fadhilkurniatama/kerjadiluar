# ASSIGNMENT Intern 6 — Kontrak, Pembiayaan & Paket

**Branch:** `intern/6-kontrak-pembiayaan`
**PR ke:** `development`

---

## Setup

```bash
git checkout intern/6-kontrak-pembiayaan
yarn install
# Buat .env.local (dari lead)
yarn dev
```

---

## Aturan Wajib

```
❌ JANGAN SENTUH:
  prisma/schema.prisma, app/api/, middleware.ts
  components/layouts/, store/, context/
  Modul milik intern lain
```

---

## Status Halaman Saat Ini

| Halaman | Kondisi |
|---|---|
| `/pembiayaan` | ⚠️ Ada, perlu dicek |
| `/pembiayaan/[schemeId]/ajukan` | ⚠️ Ada, perlu dicek |
| `/pilihan-paket` | ✅ Sudah ada tabel perbandingan |
| `/kontrak` | ❌ Belum ada halaman user |
| `/kontrak/[id]` | ❌ Belum ada |
| `/admin/kontrak` | ✅ Ada CRUD |
| `/admin/pembiayaan` | ✅ Ada |
| `/admin/paket` | ⚠️ Partial |

---

## Tahapan Kerjaan

### Tahap 1 — Audit Halaman yang Sudah Ada

Login: `user@kerjadiluar.id` / `user123`

**Pembiayaan:**
- [ ] `/pembiayaan` — apakah list skema tampil (Cicilan / Beasiswa / Sponsor)?
- [ ] Klik salah satu → form pengajuan tampil?
- [ ] Submit form → halaman sukses muncul?

**Pilihan Paket:**
- [ ] `/pilihan-paket` — tabel perbandingan tampil?
- [ ] Harga dan fitur per paket terlihat jelas?
- [ ] Responsive di mobile?

---

### Tahap 2 — Buat Halaman Kontrak User

Ini halaman yang belum ada sama sekali. Buat dari scratch.

**Buat file-file ini:**
```
app/kontrak/
├── page.tsx
└── [id]/
    └── page.tsx

modules/kontrak/
├── module.tsx
├── detail/
│   └── module.tsx
└── components/
    └── kontrak-card.tsx

hooks/kontrak/
├── type.d.ts
├── constant.ts
├── api.ts
├── hook.ts
└── index.ts
```

**`app/kontrak/page.tsx`:**
```tsx
import { Metadata, NextPage } from 'next';
import { LayoutFooter } from '@/components/footer';
import { BaseLayout } from '@/components/layouts/base/section';
import { KontrakModule } from '@/modules/kontrak';

export const metadata: Metadata = {
  title: 'Kontrak Saya | KerjaDiluar',
};

const KontrakPage: NextPage = () => (
  <BaseLayout title="Kontrak Saya">
    <KontrakModule />
    <LayoutFooter />
  </BaseLayout>
);

export default KontrakPage;
```

**`app/kontrak/[id]/page.tsx`:**
```tsx
import { Metadata, NextPage } from 'next';
import { LayoutFooter } from '@/components/footer';
import { BaseLayout } from '@/components/layouts/base/section';
import { KontrakDetailModule } from '@/modules/kontrak/detail';

const KontrakDetailPage: NextPage = () => (
  <BaseLayout title="Detail Kontrak">
    <KontrakDetailModule />
    <LayoutFooter />
  </BaseLayout>
);

export default KontrakDetailPage;
```

**Type:**
```ts
// hooks/kontrak/type.d.ts
export type TKontrak = {
  id: string;
  tipe: 'program' | 'kerja-ln';
  judul: string;
  perusahaan?: string;
  posisi?: string;
  durasi: string;
  tanggalMulai: string;
  tanggalSelesai: string;
  gajiPerBulan?: number;
  mataUang?: 'JPY' | 'KRW';
  benefit?: string[];
  terms: string[];
  status: 'draft' | 'in-review' | 'pending-signature' | 'active' | 'completed' | 'terminated';
  dokumenUrl?: string;
};
```

**Dummy data:**
```ts
// hooks/kontrak/constant.ts
export const DUMMY_KONTRAK: TKontrak[] = [
  {
    id: 'k-1',
    tipe: 'program',
    judul: 'Kontrak Program KerjaDiluar',
    durasi: '6 bulan',
    tanggalMulai: '2026-03-01',
    tanggalSelesai: '2026-09-01',
    terms: [
      'Peserta wajib mengikuti seluruh tahapan program',
      'Peserta wajib menyelesaikan pelatihan bahasa minimal N4',
      'Platform bertanggung jawab memfasilitasi matching dengan perusahaan',
    ],
    status: 'active',
  },
  {
    id: 'k-2',
    tipe: 'kerja-ln',
    judul: 'Kontrak Kerja PT Toyota Motor Japan',
    perusahaan: 'Toyota Motor Corporation',
    posisi: 'Teknisi Produksi',
    durasi: '3 tahun',
    tanggalMulai: '2026-09-15',
    tanggalSelesai: '2029-09-14',
    gajiPerBulan: 280000,
    mataUang: 'JPY',
    benefit: ['Akomodasi disediakan', 'Asuransi kesehatan', 'Tiket PP per tahun'],
    terms: [
      'Pekerja wajib mematuhi peraturan perusahaan',
      'Jam kerja 40 jam/minggu',
      'Cuti tahunan 10 hari',
    ],
    status: 'pending-signature',
    dokumenUrl: '#',
  },
];
```

**`modules/kontrak/module.tsx`** — tampilkan:
```
Header: "Kontrak Saya"

Section "Kontrak Program":
  Card: judul, status badge, tanggal mulai-selesai
  Status badge: draft=abu, in-review=kuning, pending-signature=biru, active=hijau

Section "Kontrak Kerja LN":
  Card: judul, perusahaan, posisi, durasi, gaji, status

Klik card → /kontrak/[id]

Empty state: "Kontrak belum tersedia."
```

**`modules/kontrak/detail/module.tsx`** — tampilkan:
```
- Header: judul + status badge
- Info: perusahaan, posisi, durasi, tanggal
- Gaji & Benefit (jika kontrak kerja LN)
- Isi Kontrak: list terms
- Tombol "Download PDF" (link dummy '#')
- Jika status = 'pending-signature':
    Tombol "Tanda Tangan" → alert "Fitur dalam pengembangan"
```

---

### Tahap 3 — Perbaiki Pembiayaan (Jika Ada Masalah)

Buka `modules/pembiayaan/module.tsx`.

Pastikan:
1. List skema pembiayaan tampil dengan card (Cicilan / Beasiswa / Sponsor)
2. Tiap card: nama, tipe badge, deskripsi, syarat, bunga/tenor jika cicilan
3. Tombol "Ajukan" → `/pembiayaan/[schemeId]/ajukan`
4. Ada section "Pengajuan Saya" — list pengajuan yang sudah dibuat user

Jika form di `/pembiayaan/[schemeId]/ajukan` belum ada validasi → tambahkan:
- Jumlah wajib diisi
- Tujuan penggunaan wajib diisi

---

### Tahap 4 — Cek Pilihan Paket

Buka `/pilihan-paket`.

Pastikan:
- [ ] 4 kolom paket: Starter (Gratis) | Basic | Premium | Enterprise
- [ ] Tabel perbandingan fitur jelas
- [ ] Harga per paket tampil
- [ ] Responsive di mobile: scroll horizontal atau collapse jadi 1 kolom
- [ ] Tombol "Pilih" ada — jika diklik tampilkan modal "Hubungi kami untuk upgrade" atau teks info

---

### Tahap 5 — Cek Admin Modules

Login admin: `admin@kerjadiluar.id` / `admin123`

- [ ] `/admin/kontrak` — list kontrak tampil, bisa tambah/edit?
- [ ] `/admin/pembiayaan` — list skema dan pengajuan tampil?
- [ ] `/admin/paket` — ada? (partial — lengkapi jika perlu)

Untuk `/admin/paket` jika masih partial:
- Tabel 4 paket (nama, harga, status)
- Tab "Pelanggan" — list user + paket aktif mereka

---

### Tahap 6 — Build & PR

```bash
yarn build

git add app/kontrak/ modules/kontrak/ hooks/kontrak/ \
        modules/pembiayaan/ modules/pilihan-paket/ \
        modules/admin/paket/

git commit -m "feat(kontrak): buat halaman kontrak user, lengkapi pembiayaan dan paket"
git push origin intern/6-kontrak-pembiayaan
```

---

## API Endpoints yang Sudah Tersedia

| Endpoint | Method | Deskripsi |
|---|---|---|
| `/api/kontrak` | GET | List kontrak user (auth required) |
| `/api/kontrak/[id]` | GET | Detail kontrak user |
| `/api/pembiayaan` | GET | List skema pembiayaan + pengajuan user |
| `/api/pembiayaan/ajukan` | POST | Ajukan pembiayaan (body: `{ skemaId, jumlah, tujuanPenggunaan }`) |
| `/api/paket` | GET | List paket layanan + paket aktif user |
| `/api/admin/kontrak` | GET, POST | List & buat kontrak (admin) |
| `/api/admin/kontrak/[id]` | GET, PATCH, DELETE | Detail/update/hapus kontrak (admin) |
| `/api/admin/pembiayaan` | GET, POST | List skema + pengajuan, buat skema (admin) |
| `/api/admin/pembiayaan/[id]` | PATCH, DELETE | Update/hapus (admin) |
| `/api/admin/paket` | GET, POST | CRUD paket (admin) |
| `/api/admin/paket/[id]` | PATCH, DELETE | Update/hapus paket (admin) |

**Response format `/api/kontrak`:**
```json
{
  "code": 200,
  "status": "success",
  "data": [
    {
      "id": "...",
      "tipe": "kerja-ln",
      "judul": "Kontrak Kerja PT Toyota",
      "perusahaan": "Toyota Motor Corporation",
      "posisi": "Teknisi Produksi",
      "durasi": "3 tahun",
      "status": "pending-signature",
      "benefit": ["Akomodasi", "Asuransi"],
      "terms": ["..."]
    }
  ]
}
```

**Response format `/api/pembiayaan`:**
```json
{
  "code": 200,
  "status": "success",
  "data": {
    "skema": [{ "id": "...", "nama": "Cicilan Ringan", "tipe": "cicilan", ... }],
    "pengajuan": [{ "id": "...", "jumlah": 5000000, "status": "pending", ... }]
  }
}
```

> ⚠️ **PENTING:** Untuk sekarang, tetap pakai dummy data. Integrasi API setelah UI selesai.

---

## Expected Output (Hasil Akhir yang Diharapkan)

### User Side
1. **`/kontrak`** — Halaman baru (dari scratch):
   - Section "Kontrak Program": card dengan judul, status badge, tanggal
   - Section "Kontrak Kerja LN": card dengan perusahaan, posisi, durasi, gaji, status
   - Status badge warna: draft=abu, in-review=kuning, pending-signature=biru, active=hijau
   - Klik card → `/kontrak/[id]`
   - Empty state: "Kontrak belum tersedia."

2. **`/kontrak/[id]`** — Detail kontrak:
   - Header: judul + status badge
   - Info: perusahaan, posisi, durasi, tanggal mulai-selesai
   - Gaji & Benefit (jika kontrak kerja LN)
   - Isi Kontrak: list terms
   - Tombol "Download PDF" (link dummy)
   - Jika pending-signature: tombol "Tanda Tangan" → alert "Fitur dalam pengembangan"

3. **`/pembiayaan`** — Lengkap:
   - Card skema: nama, tipe badge, deskripsi, syarat, bunga/tenor
   - Tombol "Ajukan" → form pengajuan
   - Section "Pengajuan Saya" — list pengajuan user
   - Form validasi: jumlah + tujuan wajib diisi

4. **`/pilihan-paket`** — Tabel perbandingan:
   - 4 kolom: Starter (Gratis) | Basic | Premium | Enterprise
   - Fitur per paket jelas
   - Responsive: scroll horizontal atau collapse di mobile
   - Tombol "Pilih" → modal info

### Admin Side
5. **`/admin/kontrak`** — CRUD kontrak + detail user
6. **`/admin/pembiayaan`** — List skema + pengajuan
7. **`/admin/paket`** — CRUD paket + tab pelanggan

### Screenshot Checklist
- [ ] `/kontrak` — card kontrak program + kerja LN dengan badge warna
- [ ] `/kontrak/[id]` — detail lengkap + terms
- [ ] `/pembiayaan` — card skema + section pengajuan
- [ ] `/pilihan-paket` desktop — tabel 4 kolom
- [ ] `/pilihan-paket` mobile — responsive

---

## Referensi Kode

| Kebutuhan | Lihat di |
|---|---|
| Pattern halaman baru | `app/program-persiapan/[id]/page.tsx` |
| Pattern card | `modules/lowongan-diluar/components/CardLowonganDiluar.tsx` |
| Contoh admin table | `modules/admin/lowongan/components/lowongan-table.tsx` |
| Pattern status badge | `modules/beranda/module.tsx` (STATUS_CONFIG) |
