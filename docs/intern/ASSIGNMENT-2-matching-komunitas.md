# ASSIGNMENT Intern 2 — Matching, Komunitas & Bantuan Darurat

**Branch:** `intern/2-matching-komunitas`
**PR ke:** `development`

---

## Setup

```bash
git checkout intern/2-matching-komunitas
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

❌ JANGAN UBAH baris yang ada komentar // Uncomment when API ready
  → Biarkan pakai dummy data, nanti lead yang ganti
```

---

## Status Halaman Saat Ini

| Halaman | Kondisi |
|---|---|
| `/bantuan-darurat` | ⚠️ Ada AI chat tapi data hardcoded |
| `/komunitas` | ❌ Belum ada halaman |
| `/admin/matching` | ❌ Stub kosong |
| `/admin/komunitas` | ❌ Stub kosong |
| `/admin/bantuan-darurat` | ❌ Stub kosong |

---

## Tahapan Kerjaan

### Tahap 1 — Perbaiki Bantuan Darurat

**File:** `modules/bantuan-darurat/module.tsx`

Buka file, cek yang ada. Halaman ini sudah punya AI chat. Yang perlu diperbaiki:

1. Cek `hooks/bantuan-darurat/constant.ts` — lihat struktur `DUMMY_EMERGENCY_CONTACTS`
2. Pastikan kontak darurat tampil dari hook, **bukan hardcoded** di module
3. Pastikan ada section:
   - **SOS Button** — tombol besar merah di atas, dengan `animate-pulse`
   - **Kontak Darurat** — per kategori: Medis, Hukum, Kecelakaan, Kehilangan Dokumen
   - **FAQ Darurat** — accordion pertanyaan umum

Cek hook-nya sudah ada belum:
```bash
ls hooks/bantuan-darurat/
```
Jika belum ada `hook.ts` → buat:
```ts
// hooks/bantuan-darurat/hook.ts
import { useQuery } from '@tanstack/react-query';
import { getEmergencyContacts } from './api';

export const useEmergencyContacts = () =>
  useQuery({ queryKey: ['emergency-contacts'], queryFn: getEmergencyContacts });
```

---

### Tahap 2 — Buat Halaman Komunitas

Halaman ini belum ada sama sekali. Buat dari scratch.

**Buat file-file ini:**

```
app/komunitas/
├── page.tsx          ← list semua grup komunitas
└── [id]/
    └── page.tsx      ← detail satu grup + postingan

modules/komunitas/
├── module.tsx                    ← list grup
├── detail/
│   └── module.tsx                ← detail grup
└── components/
    ├── komunitas-card.tsx        ← card satu grup
    └── komunitas-post-card.tsx   ← card satu postingan

hooks/komunitas/
├── type.d.ts
├── constant.ts       ← MOCK_KOMUNITAS data
├── api.ts
├── hook.ts
└── index.ts
```

**`app/komunitas/page.tsx`:**
```tsx
import { Metadata, NextPage } from 'next';
import { LayoutFooter } from '@/components/footer';
import { BaseLayout } from '@/components/layouts/base/section';
import { KomunitasModule } from '@/modules/komunitas';

export const metadata: Metadata = {
  title: 'Komunitas | KerjaDiluar',
  description: 'Bergabung dengan komunitas peserta KerjaDiluar.',
};

const KomunitasPage: NextPage = () => (
  <BaseLayout title="Komunitas">
    <KomunitasModule />
    <LayoutFooter />
  </BaseLayout>
);

export default KomunitasPage;
```

**`app/komunitas/[id]/page.tsx`:**
```tsx
import { Metadata, NextPage } from 'next';
import { LayoutFooter } from '@/components/footer';
import { BaseLayout } from '@/components/layouts/base/section';
import { KomunitasDetailModule } from '@/modules/komunitas/detail';

const KomunitasDetailPage: NextPage = () => (
  <BaseLayout title="Komunitas">
    <KomunitasDetailModule />
    <LayoutFooter />
  </BaseLayout>
);

export default KomunitasDetailPage;
```

**Type:**
```ts
// hooks/komunitas/type.d.ts
export type TKomunitas = {
  id: string;
  nama: string;
  negara: 'JP' | 'KR' | 'ID';
  deskripsi: string;
  jumlahAnggota: number;
  thumbnail?: string;
};

export type TKomunitasPost = {
  id: string;
  komunitasId: string;
  penulis: string;
  konten: string;
  jumlahLike: number;
  createdAt: string;
};
```

**Halaman `/komunitas` tampilkan:**
- Filter tab: Semua | Jepang | Korea | Alumni
- Grid 3 kolom card komunitas
- Tiap card: nama, negara badge, jumlah anggota, deskripsi, tombol "Lihat Grup"

**Halaman `/komunitas/[id]` tampilkan:**
- Header grup (nama, negara, jumlah anggota)
- Tab: Diskusi | Anggota
- Diskusi: list postingan dummy
- Anggota: grid nama dummy

---

### Tahap 3 — Buat Admin Matching Module

**File:** `modules/admin/matching/module.tsx`

Ganti `<EmptyState />` dengan table. Lihat `modules/admin/wawancara/module.tsx` sebagai referensi.

**Buat:**
```
hooks/admin/matching/
├── type.d.ts
├── constant.ts    ← 8-10 data matching dummy
├── request.ts
├── hook.ts
└── index.ts

modules/admin/matching/
├── module.tsx
└── components/
    ├── matching-table.tsx
    └── matching-filters.tsx
```

**Type:**
```ts
export type TMatching = {
  id: string;
  pesertaNama: string;
  pesertaEmail: string;
  lowonganJudul: string;
  perusahaan: string;
  negara: 'jp' | 'kr';
  skor: number;        // 0-100
  status: 'suggested' | 'approved' | 'rejected';
  catatanAdmin?: string;
  createdAt: string;
};
```

**Yang harus ada di UI:**
- Tabel: Peserta | Lowongan | Skor | Status | Aksi
- Badge skor: merah < 60, kuning 60-79, hijau ≥ 80
- Tombol Approve / Reject (update status di mock)
- Filter: status, negara

---

### Tahap 4 — Buat Admin Komunitas Module

**File:** `modules/admin/komunitas/module.tsx`

Ganti stub dengan module sederhana:
- Tab 1 "Grup": tabel list grup (nama, negara, anggota, status), CRUD
- Tab 2 "Postingan": tabel postingan, aksi Sembunyikan/Tampilkan

---

### Tahap 5 — Buat Admin Bantuan Darurat Module

**File:** `modules/admin/bantuan-darurat/module.tsx`

- Tabel kontak darurat (jenis, nama, nomor, negara)
- Tombol Tambah / Edit / Hapus kontak

---

### Tahap 6 — Build & PR

```bash
yarn build

git add modules/bantuan-darurat/ modules/komunitas/ app/komunitas/ \
        hooks/komunitas/ hooks/admin/matching/ hooks/admin/komunitas/ \
        hooks/admin/bantuan-darurat/ modules/admin/matching/ \
        modules/admin/komunitas/ modules/admin/bantuan-darurat/

git commit -m "feat(komunitas): add komunitas pages and admin matching, komunitas, bantuan-darurat modules"
git push origin intern/2-matching-komunitas
```

---

## API Endpoints yang Sudah Tersedia

| Endpoint | Method | Deskripsi |
|---|---|---|
| `/api/komunitas` | GET | List komunitas (filter: negara, tipe) |
| `/api/komunitas/bergabung` | POST | Join komunitas (body: `{ komunitasId }`) |
| `/api/bantuan-darurat` | GET | List laporan darurat user |
| `/api/bantuan-darurat` | POST | Kirim laporan darurat (body: `{ jenis, deskripsi, negara }`) |
| `/api/admin/komunitas` | GET, POST | CRUD komunitas (admin) |
| `/api/admin/komunitas/[id]` | PATCH, DELETE | Update/hapus komunitas (admin) |
| `/api/admin/bantuan-darurat` | GET | List semua laporan darurat (admin) |
| `/api/admin/bantuan-darurat/[id]` | PATCH | Update status laporan (admin) |

**Response format:**
```json
{
  "code": 200,
  "status": "success",
  "message": "Data retrieved successfully",
  "data": [...]
}
```

> ⚠️ **PENTING:** Untuk sekarang, tetap pakai dummy data dulu. Integrasi API dilakukan setelah UI selesai dan di-review lead.

---

## Expected Output (Hasil Akhir yang Diharapkan)

### User Side
1. **`/bantuan-darurat`** — Halaman darurat lengkap:
   - SOS button merah besar dengan `animate-pulse`
   - Kontak darurat per kategori (Medis, Hukum, Kecelakaan, Kehilangan Dokumen)
   - Data dari hook, bukan hardcoded
   - FAQ accordion

2. **`/komunitas`** — Halaman list komunitas:
   - Filter tab: Semua | Jepang | Korea | Alumni
   - Grid 3 kolom card (1 mobile, 2 tablet, 3 desktop)
   - Tiap card: nama, negara badge, jumlah anggota, deskripsi, tombol "Lihat Grup"
   - Loading skeleton + empty state

3. **`/komunitas/[id]`** — Detail komunitas:
   - Header grup (nama, negara, jumlah anggota)
   - Tab: Diskusi | Anggota
   - List postingan dummy + grid anggota dummy

### Admin Side
4. **`/admin/matching`** — Tabel matching:
   - Kolom: Peserta | Lowongan | Skor | Status | Aksi
   - Badge skor: merah < 60, kuning 60-79, hijau ≥ 80
   - Tombol Approve/Reject
   - Filter status + negara

5. **`/admin/komunitas`** — Tab Grup + Postingan, CRUD

6. **`/admin/bantuan-darurat`** — Tabel kontak darurat, CRUD

### Screenshot Checklist
- [ ] `/bantuan-darurat` — SOS button + kontak darurat
- [ ] `/komunitas` desktop (3 kolom) + mobile (1 kolom)
- [ ] `/komunitas/[id]` — tab Diskusi + Anggota
- [ ] `/admin/matching` — tabel dengan badge skor warna

---

## Referensi Kode

| Kebutuhan | Lihat di |
|---|---|
| Pattern halaman user | `app/pelatihan/page.tsx` |
| Pattern module | `modules/pelatihan/module.tsx` |
| Pattern admin table | `modules/admin/wawancara/module.tsx` |
| Pattern mock hook | `hooks/admin/wawancara/` |
