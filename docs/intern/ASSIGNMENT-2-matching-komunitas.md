# ASSIGNMENT Intern 2 — Matching, Komunitas & Bantuan Darurat

**Branch:** `intern/2-matching-komunitas`
**Base dari:** `production`
**PR target:** `development`

---

## Modul yang Dikerjakan

1. **Matching & CV** — user lihat hasil matching dan status lamaran
2. **Komunitas** — user gabung grup & diskusi sesama peserta
3. **Bantuan Darurat** — user akses kontak & SOS di luar negeri

---

## Setup

```bash
git clone [repo-url]
cd fe-kerjadiluar
git checkout intern/2-matching-komunitas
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
- middleware.ts
- next.config.js, tailwind.config.js
- components/layouts/, components/molecules/navbar/
- store/, context/
- app/lowongan-diluar/  (milik Intern 1)
- hooks/lowongan/       (milik Intern 1)

✅ BOLEH DIEDIT:
- app/komunitas/            (buat baru)
- app/bantuan-darurat/
- modules/komunitas/        (buat baru)
- modules/bantuan-darurat/
- hooks/komunitas/          (buat baru)
- hooks/bantuan-darurat/
- modules/admin/matching/   (ganti stub → full)
- modules/admin/komunitas/  (ganti stub → full)
- modules/admin/bantuan-darurat/ (ganti stub → full)
- hooks/admin/matching/
- hooks/admin/komunitas/
- hooks/admin/bantuan-darurat/
```

---

## Halaman yang Sudah Ada

| Route | File | Status | Yang Perlu Dilakukan |
|---|---|---|---|
| `/bantuan-darurat` | `app/bantuan-darurat/page.tsx` | ✅ Ada | Lengkapi: kontak darurat, SOS button, FAQ |

---

## Halaman yang Perlu Dibuat dari Scratch

### User Pages

| Route | File yang Dibuat | Deskripsi |
|---|---|---|
| `/komunitas` | `app/komunitas/page.tsx` | List semua grup komunitas (Jepang, Korea, Alumni) |
| `/komunitas/[id]` | `app/komunitas/[id]/page.tsx` | Detail grup: post, anggota, tombol gabung |

### Admin Pages (Ganti Stub → Full Module)

| Route | Yang Dilakukan |
|---|---|
| `/admin/matching` | Buat full CRUD: tabel peserta+lowongan, skor match, approve/reject |
| `/admin/komunitas` | Buat full: list grup, moderasi post (approve/hide/flag) |
| `/admin/bantuan-darurat` | Buat full: kelola kontak darurat, riwayat SOS |

---

## Pattern User Page

```tsx
// app/komunitas/page.tsx
import { Metadata, NextPage } from 'next';
import { LayoutFooter } from '@/components/footer';
import { BaseLayout } from '@/components/layouts/base/section';
import { KomunitasModule } from '@/modules/komunitas';

export const metadata: Metadata = {
  title: 'Komunitas | KerjaDiluar',
  description: 'Bergabung dengan komunitas peserta KerjaDiluar.',
};

const KomunitasPage: NextPage = () => {
  return (
    <BaseLayout title="Komunitas">
      <KomunitasModule />
      <LayoutFooter />
    </BaseLayout>
  );
};

export default KomunitasPage;
```

> `BaseLayout` sudah include Navbar. `LayoutFooter` selalu di akhir. Jangan tambah navbar manual.

---

## Mock Data Structure (WAJIB IKUTI)

### `hooks/komunitas/type.d.ts`
```ts
export type TKomunitas = {
  id: string;
  nama: string;
  negara: 'JP' | 'KR' | 'ID'; // ID = Alumni Indonesia
  deskripsi: string;
  jumlahAnggota: number;
  thumbnail?: string;
  status: 'active' | 'inactive';
  createdAt: string;
};

export type TKomunitasPost = {
  id: string;
  komunitasId: string;
  penulisId: string;
  penulisNama: string;
  penulisAvatar?: string;
  konten: string;
  jumlahLike: number;
  jumlahKomentar: number;
  status: 'published' | 'hidden' | 'flagged';
  createdAt: string;
};

export type TKomunitasFilters = {
  search?: string;
  negara?: string;
};
```

### `hooks/bantuan-darurat/type.d.ts`
```ts
export type TKontakDarurat = {
  id: string;
  jenis: 'medis' | 'hukum' | 'kecelakaan' | 'kehilangan-dokumen' | 'kekerasan' | 'umum';
  nama: string;
  negara: 'JP' | 'KR';
  nomorTelepon: string;
  nomorWhatsapp?: string;
  alamat?: string;
  jamOperasional?: string; // contoh: '24 jam' atau '08:00-17:00'
  catatan?: string;
};

export type TLaporanSOS = {
  id: string;
  userId: string;
  namaUser: string;
  jenis: TKontakDarurat['jenis'];
  deskripsi: string;
  status: 'open' | 'handled' | 'resolved';
  createdAt: string;
};
```

### `hooks/admin/matching/type.d.ts`
```ts
export type TMatching = {
  id: string;
  pesertaId: string;
  pesertaNama: string;
  pesertaEmail: string;
  lowonganId: string;
  lowonganJudul: string;
  perusahaan: string;
  negara: 'JP' | 'KR';
  skorTotal: number; // 0-100
  skorDetail: {
    bahasa: number;
    skill: number;
    pengalaman: number;
    tipeKontrak: number;
    gaji: number;
  };
  status: 'suggested' | 'approved' | 'rejected';
  catatanAdmin?: string;
  createdAt: string;
};

export type TMatchingFilters = {
  search?: string;
  status?: string;
  negara?: string;
  skorMin?: number;
  page?: number;
  limit?: number;
};
```

---

## Detail Tiap Halaman

### `/komunitas` — List Grup
- Header: judul "Komunitas KerjaDiluar" + deskripsi singkat
- Grid card 3 kolom (desktop) / 2 (tablet) / 1 (mobile)
- Tiap card: thumbnail, nama grup, negara badge, jumlah anggota, tombol "Lihat Grup"
- Filter tab: Semua | Jepang | Korea | Alumni

### `/komunitas/[id]` — Detail Grup
- Banner grup + info (nama, negara, jumlah anggota)
- Tombol "Bergabung" (jika belum join)
- Tab: Diskusi | Anggota
- Tab Diskusi: list post, tombol Like, tombol Komentar (tidak perlu berfungsi — cukup tampil)
- Tab Anggota: grid avatar + nama anggota

### `/bantuan-darurat` — Emergency Page
- **SOS Button** — tombol besar merah di atas halaman dengan pulse animation
  ```tsx
  <button className="w-32 h-32 bg-red-600 rounded-full animate-pulse flex items-center justify-center text-white font-bold text-xl shadow-2xl">
    SOS
  </button>
  ```
- Klik SOS: buka modal pilih jenis bantuan (Medis, Hukum, Kecelakaan, dll)
- Setelah pilih: tampilkan nomor telepon + tombol WhatsApp deeplink
- List kontak darurat per kategori dengan ikon
- FAQ darurat (accordion)

### Admin `/admin/matching` — Full Module
- Tabel: Nama Peserta | Lowongan | Perusahaan | Skor | Status | Aksi
- Badge skor: merah (<60), kuning (60-79), hijau (≥80)
- Aksi: Approve | Reject (dengan input catatan)
- Filter: status, negara, skor minimum
- Tidak perlu form create (matching dilakukan otomatis sistem)

### Admin `/admin/komunitas` — Full Module
- List grup komunitas (tabel: nama, negara, anggota, status, aksi)
- CRUD grup (tambah, edit, nonaktifkan)
- Tab "Laporan Post": list post yang diflagged → aksi: sembunyikan / biarkan

### Admin `/admin/bantuan-darurat` — Full Module
- CRUD kontak darurat (jenis, nama, nomor, negara)
- Tab "Riwayat SOS": tabel laporan SOS masuk + status penanganan

---

## Checklist Sebelum PR

- [ ] `yarn build` tidak error
- [ ] SOS button punya pulse animation dan buka modal
- [ ] Semua halaman ada loading skeleton
- [ ] Semua halaman ada empty state
- [ ] Admin matching: approve/reject berfungsi di mock
- [ ] Responsive: 1/2/3 kolom
- [ ] Tidak ada `any` type
- [ ] Tidak ada file di luar scope yang diedit

---

## Cara Submit PR

```bash
git add .
git commit -m "feat(komunitas): add komunitas, bantuan-darurat pages and admin matching module"
git push origin intern/2-matching-komunitas
# Buat PR: intern/2-matching-komunitas → development
```

---

## Koordinasi dengan Intern Lain

- **Intern 1** membuat data Lowongan → kamu perlu data lowongan di matching. Gunakan `MOCK_LOWONGAN` yang sama strukturnya (copy type, jangan import langsung dari modul intern 1)
- **Intern 4** membuat Wawancara → setelah matching approved, intern 4 yang handle wawancara
