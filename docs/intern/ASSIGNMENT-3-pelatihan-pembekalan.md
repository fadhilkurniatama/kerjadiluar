# ASSIGNMENT Intern 3 — Pelatihan, Program Persiapan & Pembekalan

**Branch:** `intern/3-pelatihan-pembekalan`
**PR ke:** `development`

---

## Setup

```bash
git checkout intern/3-pelatihan-pembekalan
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

❌ JANGAN UBAH baris // Uncomment when API ready di api.ts
```

---

## Status Halaman Saat Ini

| Halaman | Kondisi |
|---|---|
| `/pelatihan` | ✅ Sudah ada dan jalan |
| `/pelatihan/[id]` | ✅ Sudah ada |
| `/pelatihan/[id]/daftar` | ✅ Sudah ada |
| `/program-persiapan` | ✅ Sudah ada dan jalan |
| `/program-persiapan/[id]` | ✅ Sudah ada |
| `/studi-ku` | ⚠️ Ada, tapi menampilkan pendaftaran program — bukan pembekalan |
| `/admin/pelatihan` | ✅ Ada CRUD |
| `/admin/program-persiapan` | ✅ Ada CRUD |
| `/admin/pembekalan` | ✅ Ada CRUD |

---

## Tahapan Kerjaan

### Tahap 1 — Cek & Verifikasi yang Sudah Ada

Login: `user@kerjadiluar.id` / `user123`

Cek satu per satu:
- [ ] `/pelatihan` — list pelatihan tampil, filter jalan
- [ ] `/pelatihan/[id]` — klik satu pelatihan, detail tampil lengkap
- [ ] `/program-persiapan` — list tampil
- [ ] `/program-persiapan/[id]` — detail tampil

Catat kalau ada yang error atau tampilan aneh.

---

### Tahap 2 — Perbaiki Halaman Pelatihan (Jika Ada Masalah)

Buka `modules/pelatihan/module.tsx`. Pastikan:

1. **Filter** — filter kategori (Bahasa Jepang / Korea / Budaya / CV / Interview) berfungsi
2. **Search** — search nama pelatihan berfungsi
3. **Card** — tiap card tampilkan: thumbnail/icon, nama, instruktur, durasi, harga/gratis, kapasitas
4. **Loading skeleton** — saat data loading, ada skeleton (bukan teks "Memuat...")
5. **Empty state** — jika filter tidak ada hasilnya, tampilkan pesan yang jelas

Jika loading masih pakai `<p>Memuat data...</p>` → ganti dengan skeleton:
```tsx
// Contoh skeleton
const PelatihanSkeleton = () => (
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-pulse">
    {[1,2,3,4,5,6].map(i => (
      <div key={i} className="bg-white rounded-2xl p-5 border border-neutral-200">
        <div className="h-40 bg-gray-200 rounded-xl mb-4" />
        <div className="h-5 w-3/4 bg-gray-200 rounded mb-2" />
        <div className="h-4 w-1/2 bg-gray-200 rounded" />
      </div>
    ))}
  </div>
);
```

---

### Tahap 3 — Perbaiki Studi-Ku Jadi Halaman Pembekalan

**File:** `modules/studi-ku/module.tsx`

Saat ini `/studi-ku` menampilkan **riwayat pendaftaran program persiapan** — ini bukan pembekalan.

Kamu perlu mengubahnya menjadi halaman **Pembekalan Keberangkatan** (pipeline step 8 — wajib sebelum berangkat ke LN).

**Buat hook baru untuk pembekalan:**
```
hooks/pembekalan/
├── type.d.ts
├── constant.ts    ← data dummy modul pembekalan
├── api.ts
├── hook.ts
└── index.ts
```

**Type:**
```ts
// hooks/pembekalan/type.d.ts
export type TPembekalanModul = {
  id: string;
  urutan: number;
  judul: string;
  deskripsi: string;
  durasi: string;       // '2 jam'
  isRequired: boolean;
};

export type TProgressPembekalan = {
  modulId: string;
  selesai: boolean;
};
```

**Constant (4 modul wajib):**
```ts
// hooks/pembekalan/constant.ts
export const MODUL_PEMBEKALAN: TPembekalanModul[] = [
  { id: 'pb-1', urutan: 1, judul: 'Orientasi Perusahaan', deskripsi: 'Pengenalan budaya kerja dan struktur perusahaan di Jepang/Korea.', durasi: '2 jam', isRequired: true },
  { id: 'pb-2', urutan: 2, judul: 'Etika Kerja di Luar Negeri', deskripsi: 'Sopan santun, aturan berpakaian, dan komunikasi di tempat kerja.', durasi: '1.5 jam', isRequired: true },
  { id: 'pb-3', urutan: 3, judul: 'K3 & Keselamatan Kerja', deskripsi: 'Prosedur keselamatan dan kesehatan kerja yang wajib diketahui.', durasi: '2 jam', isRequired: true },
  { id: 'pb-4', urutan: 4, judul: 'Hak & Kewajiban Pekerja Migran', deskripsi: 'UU ketenagakerjaan, hak upah, cuti, dan perlindungan hukum.', durasi: '1.5 jam', isRequired: true },
];
```

**Tampilan `/studi-ku` yang baru:**
```
┌─────────────────────────────────────────────┐
│  Pembekalan Keberangkatan                   │
│  Progress: 1/4 modul selesai (25%)          │
│  [████░░░░░░] 25%                           │
├─────────────────────────────────────────────┤
│  1. ✓ Orientasi Perusahaan      [Selesai]   │
│  2. → Etika Kerja di LN         [Mulai]     │
│  3. ○ K3 & Keselamatan Kerja    [Terkunci]  │
│  4. ○ Hak & Kewajiban Pekerja   [Terkunci]  │
├─────────────────────────────────────────────┤
│  Checklist Keberangkatan                    │
│  Dokumen:                                   │
│  ☐ Paspor valid minimal 2 tahun             │
│  ☐ Visa kerja approved                      │
│  ☐ Kontrak kerja sudah tanda tangan         │
│  Kesehatan:                                 │
│  ☐ Surat keterangan sehat                   │
│  ☐ Asuransi aktif                           │
│  Keuangan:                                  │
│  ☐ Tiket pesawat sudah booking              │
└─────────────────────────────────────────────┘
```

Logika UI:
- Simpan progress di `useState` lokal (tidak perlu API)
- Modul terkunci jika modul sebelumnya belum selesai
- Tombol "Tandai Selesai" per modul
- Checklist bisa dicentang (state lokal)

---

### Tahap 4 — Cek Admin Modules

Buka admin panel: login `admin@kerjadiluar.id` / `admin123`

- [ ] `/admin/pelatihan` — CRUD berfungsi?
- [ ] `/admin/program-persiapan` — CRUD berfungsi?
- [ ] `/admin/pembekalan` — ada dan berfungsi?

Jika ada yang rusak atau tidak konsisten → perbaiki.

---

### Tahap 5 — Build & PR

```bash
yarn build

git add modules/pelatihan/ modules/studi-ku/ hooks/pembekalan/ \
        modules/admin/pelatihan/ modules/admin/pembekalan/

git commit -m "feat(pembekalan): refactor studi-ku jadi halaman pembekalan dengan progress tracker"
git push origin intern/3-pelatihan-pembekalan
```

---

## API Endpoints yang Sudah Tersedia

| Endpoint | Method | Deskripsi |
|---|---|---|
| `/api/pelatihan` | GET | List pelatihan (filter: kategori, negara, search) |
| `/api/pembekalan` | GET | List modul pembekalan + progress user |
| `/api/pembekalan/progress` | POST | Tandai modul selesai (body: `{ modulId }`) |
| `/api/program-persiapan` | GET | List program persiapan (sudah aktif) |
| `/api/studi-ku` | GET | Riwayat pendaftaran program user |
| `/api/admin/pelatihan` | GET, POST | CRUD pelatihan (admin) |
| `/api/admin/pelatihan/[id]` | GET, PATCH, DELETE | Detail/update/hapus pelatihan |

**Response format:**
```json
{
  "code": 200,
  "status": "success",
  "message": "Data retrieved successfully",
  "data": { "modul": [...], "progress": [...] }
}
```

**Contoh integrasi pembekalan (nanti):**
```ts
// hooks/pembekalan/api.ts
import api from '@/config/api/apiConfig';

export const getPembekalan = async () => {
  const { data } = await api.get('/pembekalan');
  return data;
};

export const markModulSelesai = async (modulId: string) => {
  const { data } = await api.post('/pembekalan/progress', { modulId });
  return data;
};
```

> ⚠️ **PENTING:** Untuk sekarang, tetap pakai dummy data + state lokal dulu. Integrasi API setelah UI selesai.

---

## Expected Output (Hasil Akhir yang Diharapkan)

### User Side
1. **`/pelatihan`** — List pelatihan lengkap:
   - Filter kategori: Bahasa Jepang | Korea | Budaya | CV | Interview
   - Search nama pelatihan
   - Card: thumbnail, nama, instruktur, durasi, harga/gratis, kapasitas
   - Loading skeleton (bukan teks "Memuat...")
   - Empty state jika filter kosong
   - Responsive grid

2. **`/studi-ku`** — Berubah jadi halaman **Pembekalan Keberangkatan**:
   - Progress bar: "1/4 modul selesai (25%)" dengan visual bar
   - 4 modul berurutan:
     - ✓ Selesai → badge hijau
     - → Sedang dikerjakan → tombol "Mulai"
     - ○ Terkunci → disabled (modul sebelumnya belum selesai)
   - Checklist Keberangkatan:
     - Dokumen: Paspor, Visa, Kontrak
     - Kesehatan: Surat sehat, Asuransi
     - Keuangan: Tiket pesawat
   - Semua state lokal (useState)

3. **`/pelatihan/[id]`** — Detail pelatihan tampil lengkap
4. **`/program-persiapan`** — List program tampil

### Admin Side
5. **`/admin/pelatihan`** — CRUD berfungsi
6. **`/admin/program-persiapan`** — CRUD berfungsi
7. **`/admin/pembekalan`** — CRUD berfungsi

### Screenshot Checklist
- [ ] `/pelatihan` desktop — grid card + filter
- [ ] `/pelatihan` mobile — 1 kolom
- [ ] `/studi-ku` — progress bar + 4 modul + checklist
- [ ] Loading skeleton pelatihan

---

## Referensi Kode

| Kebutuhan | Lihat di |
|---|---|
| Pattern halaman user | `app/pelatihan/page.tsx` |
| Contoh progress bar | `modules/program-persiapan/` |
| Contoh admin CRUD | `modules/admin/pelatihan/module.tsx` |
