# ASSIGNMENT Intern 4 — Tes & Sertifikasi + Wawancara

**Branch:** `intern/4-tes-wawancara`
**PR ke:** `development`

---

## Setup

```bash
git checkout intern/4-tes-wawancara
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

❌ JANGAN UBAH hooks/tes-sertifikasi/api.ts
  → Ada baris // Uncomment when API ready — biarkan, pakai dummy dulu
```

---

## Status Halaman Saat Ini

| Halaman | Kondisi |
|---|---|
| `/tes-sertifikasi` | ⚠️ Ada hero section, tapi card list KOSONG (TODO) |
| `/wawancara-persetujuan` | ✅ Sudah jalan & terhubung API |
| `/wawancara-persetujuan/[id]` | ✅ Sudah ada |
| `/wawancara-persetujuan/[id]/konfirmasi` | ✅ Sudah ada |
| `/admin/tes-sertifikasi` | ✅ Ada CRUD |
| `/admin/wawancara` | ✅ Ada CRUD |

---

## Tahapan Kerjaan

### Tahap 1 — Isi Card Grid Tes Sertifikasi

**File:** `modules/tes-sertifikasi/module.tsx`

Buka file. Kamu lihat ini:
```tsx
{/* TODO: Implement certification list from data */}
<p className="text-neutral-400 col-span-full text-center py-10">
  Daftar Tes & Sertifikasi akan ditampilkan di sini
</p>
```

**Hapus baris TODO itu.** Data sudah ada dari hook (`data`). Cek dulu:
```bash
cat hooks/tes-sertifikasi/type.ts
cat hooks/tes-sertifikasi/constant.ts
```

Lalu buat card component di `modules/tes-sertifikasi/components/TesCard.tsx`:

```
Tiap card tampilkan:
- Nama tes (JLPT, EPS-TOPIK, dll)
- Tipe badge (Bahasa / Teknis)
- Badge "WAJIB" jika is_required = true
- Durasi tes
- Nilai lulus
- Jadwal terdekat (next_schedule)
- Biaya (fee)
- Tombol "Daftar Tes"
```

Render di module:
```tsx
{data?.data?.map((item) => (
  <TesCard key={item.id} data={item} />
))}
```

Tambah juga di module:
- **Loading skeleton** saat isLoading (ganti teks "Memuat data...")
- **Empty state** jika tidak ada data
- **Filter tabs**: Semua | Bahasa | Teknis | Wajib Saja

---

### Tahap 2 — Buat Halaman Hasil Tes

Route `/tes-sertifikasi/hasil` belum ada. Buat:

```
app/tes-sertifikasi/hasil/
└── page.tsx

modules/tes-sertifikasi/hasil/
└── module.tsx
```

**`app/tes-sertifikasi/hasil/page.tsx`:**
```tsx
import { Metadata, NextPage } from 'next';
import { LayoutFooter } from '@/components/footer';
import { BaseLayout } from '@/components/layouts/base/section';
import { HasilTesModule } from '@/modules/tes-sertifikasi/hasil';

export const metadata: Metadata = {
  title: 'Hasil Tes | KerjaDiluar',
};

const HasilTesPage: NextPage = () => (
  <BaseLayout title="Hasil Tes">
    <HasilTesModule />
    <LayoutFooter />
  </BaseLayout>
);

export default HasilTesPage;
```

**`modules/tes-sertifikasi/hasil/module.tsx`** — tampilkan:
```
Tabel riwayat tes user:
- Nama Tes
- Tanggal Ikut
- Nilai (angka)
- Status: Lulus ✓ / Tidak Lulus ✗
- Sertifikat (tombol Download jika lulus)

Buat dummy data di hooks/tes-sertifikasi/constant.ts:
export const DUMMY_RIWAYAT_TES = [
  { id: '1', nama: 'JLPT N4', tanggal: '2026-02-10', nilai: 85, lulus: true, sertifikatUrl: '#' },
  { id: '2', nama: 'EPS-TOPIK', tanggal: '2026-01-15', nilai: 55, lulus: false },
];
```

---

### Tahap 3 — Cek Wawancara

Login: `user@kerjadiluar.id` / `user123`

Buka `/wawancara-persetujuan` dan pastikan:
- [ ] List wawancara tampil
- [ ] Klik satu wawancara → detail terbuka
- [ ] Tombol konfirmasi hadir berfungsi
- [ ] **Link Zoom hanya muncul jika status = 'approved'** — ini wajib!

Cek di `modules/wawancara-persetujuan/`:
```tsx
// Pastikan ada kondisi ini sebelum tampilkan link zoom:
{wawancara.statusUser === 'approved' && wawancara.linkZoom && (
  <a href={wawancara.linkZoom}>Buka Link Zoom</a>
)}
```

Jika belum ada kondisi ini → tambahkan.

---

### Tahap 4 — Cek Admin Modules

Login admin: `admin@kerjadiluar.id` / `admin123`

- [ ] `/admin/tes-sertifikasi` — list tampil, tambah tes bisa, edit bisa
- [ ] `/admin/wawancara` — list wawancara tampil, bisa tambah jadwal

Jika ada error atau tampilan rusak → perbaiki.

---

### Tahap 5 — Tambahkan Link "Hasil Tes" di Halaman Tes

Di `/tes-sertifikasi`, tambahkan tombol/link ke halaman hasil:
```tsx
<Link href="/tes-sertifikasi/hasil" className="...">
  Lihat Riwayat Hasil Tes Saya →
</Link>
```

---

### Tahap 6 — Build & PR

```bash
yarn build

git add modules/tes-sertifikasi/ app/tes-sertifikasi/ hooks/tes-sertifikasi/ \
        modules/wawancara-persetujuan/

git commit -m "feat(tes): isi card grid tes sertifikasi dan buat halaman hasil tes"
git push origin intern/4-tes-wawancara
```

---

## API Endpoints yang Sudah Tersedia

| Endpoint | Method | Deskripsi |
|---|---|---|
| `/api/tes-sertifikasi` | GET | List tes & sertifikasi (filter: tipe, negara, is_required) |
| `/api/tes-sertifikasi/hasil` | GET | Riwayat hasil tes user (auth required) |
| `/api/wawancara` | GET | List wawancara user (sudah aktif) |
| `/api/wawancara/[id]` | GET, PATCH | Detail & konfirmasi wawancara |
| `/api/admin/tes-sertifikasi` | GET, POST | CRUD tes (admin) |
| `/api/admin/tes-sertifikasi/[id]` | PATCH, DELETE | Update/hapus tes (admin) |
| `/api/admin/wawancara` | GET | List semua wawancara (admin, sudah aktif) |

**Response format:**
```json
{
  "code": 200,
  "status": "success",
  "message": "Data retrieved successfully",
  "data": [
    {
      "id": "...",
      "nama": "JLPT N4",
      "tipe": "Bahasa",
      "negara": "JP",
      "deskripsi": "...",
      "durasi": "120 menit",
      "nilaiLulus": 80,
      "biaya": 500000,
      "isRequired": true,
      "nextSchedule": "2026-06-01T00:00:00Z"
    }
  ]
}
```

**Contoh integrasi (nanti):**
```ts
// hooks/tes-sertifikasi/api.ts
import api from '@/config/api/apiConfig';

export const getTesSertifikasiList = async (params?: any) => {
  const { data } = await api.get('/tes-sertifikasi', { params });
  return data;
};

export const getHasilTes = async () => {
  const { data } = await api.get('/tes-sertifikasi/hasil');
  return data;
};
```

> ⚠️ **PENTING:** Untuk sekarang, tetap pakai dummy data. Integrasi API setelah UI selesai.

---

## Expected Output (Hasil Akhir yang Diharapkan)

### User Side
1. **`/tes-sertifikasi`** — Card grid tes (bukan TODO kosong lagi):
   - Filter tabs: Semua | Bahasa | Teknis | Wajib Saja
   - Tiap card: nama tes, tipe badge, badge "WAJIB" jika required, durasi, nilai lulus, jadwal, biaya, tombol "Daftar Tes"
   - Loading skeleton + empty state
   - Responsive: 1 col mobile, 2 tablet, 3 desktop
   - Link "Lihat Riwayat Hasil Tes Saya →" di atas/bawah grid

2. **`/tes-sertifikasi/hasil`** — Halaman baru:
   - Tabel riwayat: Nama Tes | Tanggal | Nilai | Status (Lulus ✓ / Tidak ✗) | Sertifikat
   - Tombol Download sertifikat jika lulus
   - Empty state jika belum pernah tes

3. **`/wawancara-persetujuan`** — Sudah jalan, pastikan:
   - List wawancara tampil
   - Detail terbuka saat diklik
   - Konfirmasi hadir berfungsi
   - **Link Zoom HANYA muncul jika `statusUser === 'approved'`**

### Admin Side
4. **`/admin/tes-sertifikasi`** — CRUD berfungsi
5. **`/admin/wawancara`** — CRUD berfungsi

### Screenshot Checklist
- [ ] `/tes-sertifikasi` desktop — card grid dengan badge warna
- [ ] `/tes-sertifikasi` mobile — 1 kolom
- [ ] `/tes-sertifikasi/hasil` — tabel riwayat
- [ ] `/wawancara-persetujuan/[id]` — link zoom hidden saat status bukan approved

---

## Referensi Kode

| Kebutuhan | Lihat di |
|---|---|
| Pattern card component | `modules/lowongan-diluar/components/CardLowonganDiluar.tsx` |
| Pattern halaman baru | `app/pelatihan/[id]/page.tsx` |
| Wawancara yang sudah jalan | `modules/wawancara-persetujuan/module.tsx` |
| Pattern filter tabs | `modules/pelatihan/module.tsx` |
