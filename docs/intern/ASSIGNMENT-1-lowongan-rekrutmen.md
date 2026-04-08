# ASSIGNMENT Intern 1 — Lowongan & Rekrutmen Mitra

**Branch:** `intern/1-lowongan-rekrutmen`
**PR ke:** `development`

---

## Setup (Lakukan Sekali)

```bash
git clone https://github.com/ary-bod/fe-kerjadiluar.git
cd fe-kerjadiluar
git checkout intern/1-lowongan-rekrutmen
yarn install
```

Buat file `.env.local` di root folder (isi dari lead):
```env
NEXTAUTH_SECRET=dev-secret-kerjadiluar
NEXTAUTH_URL=http://localhost:4200
```

```bash
yarn dev
# Buka http://localhost:4200
```

---

## Aturan Wajib

```
❌ JANGAN SENTUH (milik lead):
  prisma/schema.prisma
  app/api/
  middleware.ts
  next.config.js
  tailwind.config.js
  components/layouts/
  store/
  context/

❌ JANGAN SENTUH (milik intern lain):
  app/tes-sertifikasi/
  app/wawancara-persetujuan/
  app/pelatihan/
  app/komunitas/
  app/visa-izin-tinggal/

❌ JANGAN UBAH file api.ts yang ada TODO comment:
  hooks/rekrutmen-kerjasama/api.ts  ← ada baris // Uncomment when API ready
  → Biarkan, jangan diubah
```

---

## Status Halaman Saat Ini

| Halaman | Kondisi |
|---|---|
| `/lowongan-diluar` | ✅ Sudah jalan & terhubung API |
| `/lowongan-diluar/detail/[id]` | ✅ Sudah jalan |
| `/lowongan-diluar/apply/[id]` | ✅ Sudah jalan |
| `/lowongan-diluar/riwayat` | ✅ Sudah jalan |
| `/rekrutmen-kerjasama` | ⚠️ Ada tapi isi card KOSONG (TODO) |
| `/admin/lowongan` | ✅ Sudah ada CRUD lengkap |
| `/admin/rekrutmen` | ✅ Sudah ada CRUD lengkap |
| `/admin/lamaran` | ❌ Masih stub kosong |

---

## Tahapan Kerjaan

### Tahap 1 — Cek & Verifikasi yang Sudah Ada

```bash
# Login dulu di browser
# Email: user@kerjadiluar.id / Password: user123
```

Buka satu per satu dan pastikan berfungsi:
- [ ] `/lowongan-diluar` — list muncul, search & filter jalan
- [ ] `/lowongan-diluar/detail/[id]` — klik salah satu lowongan, detail tampil
- [ ] `/lowongan-diluar/apply/[id]` — form apply tampil & bisa disubmit
- [ ] `/lowongan-diluar/riwayat` — riwayat lamaran tampil

Jika ada yang error atau tampilannya rusak → **perbaiki dulu** sebelum lanjut.

---

### Tahap 2 — Isi Card Grid Rekrutmen Mitra

**File:** `modules/rekrutmen-kerjasama/module.tsx`

Buka file tersebut. Kamu akan lihat:
```tsx
{/* TODO: Implement card list from data */}
<p className="text-neutral-400 col-span-full text-center py-10">
  Daftar Rekrutmen & Kerjasama akan ditampilkan di sini
</p>
```

**Hapus baris TODO itu** dan ganti dengan card grid. Data sudah ada dari hook (`data`), tinggal dirender.

Cek dulu struktur datanya:
```bash
cat hooks/rekrutmen-kerjasama/type.ts
# atau
cat hooks/rekrutmen-kerjasama/constant.ts
```

Lalu buat card component di `modules/rekrutmen-kerjasama/components/RekrutmenCard.tsx`:
```tsx
// Tiap card tampilkan:
// - Nama perusahaan
// - Negara (badge: Jepang / Korea)
// - Industri
// - Posisi tersedia
// - Range gaji
// - Durasi kontrak
// - Tombol "Lihat Detail"
```

Render di module:
```tsx
{data?.data?.map((item) => (
  <RekrutmenCard key={item.id} data={item} />
))}
```

Tambah juga:
- Loading skeleton saat `isLoading === true`
- Empty state jika `data?.data?.length === 0`

---

### Tahap 3 — Buat Admin Lamaran Module

**File:** `modules/admin/lamaran/module.tsx`

Saat ini isinya hanya `<EmptyState />`. Ganti dengan module lengkap.

**Lihat contoh:** `modules/admin/lowongan/module.tsx` — ikuti struktur yang sama.

Yang harus ada di Lamaran module:
```
Tabel kolom:
- Nama Pelamar
- Email
- Lowongan yang Dilamar
- Perusahaan
- Tanggal Lamar
- Status (pending / reviewed / accepted / rejected)
- Aksi (Lihat Detail, Update Status)

Filter:
- Search nama / email
- Filter status

Data: gunakan MOCK_LAMARAN dari hooks/admin/lamaran/constant.ts
Jika belum ada constant.ts → buat dengan data dummy 5-10 lamaran
```

Buat file yang dibutuhkan:
```
hooks/admin/lamaran/
├── type.d.ts       ← type TLamaran
├── constant.ts     ← MOCK_LAMARAN data
├── request.ts      ← getLamaran() dengan setTimeout 500ms
├── hook.ts         ← useLamaran() dengan useQuery
└── index.ts        ← export semua

modules/admin/lamaran/
├── module.tsx              ← sudah ada, isi ulang
└── components/
    ├── lamaran-table.tsx   ← buat baru
    └── lamaran-filters.tsx ← buat baru
```

---

### Tahap 4 — Polish & Responsive Check

- Cek semua halaman di mobile (chrome devtools → toggle device toolbar)
- Pastikan 1 kolom di mobile, 2 di tablet, 3 di desktop
- Tidak ada teks yang terpotong
- Semua tombol bisa diklik dengan mudah di mobile

---

### Tahap 5 — Build & PR

```bash
yarn build
# Pastikan tidak ada error!

git add modules/rekrutmen-kerjasama/ hooks/admin/lamaran/ modules/admin/lamaran/
git commit -m "feat(rekrutmen): isi card grid rekrutmen dan buat admin lamaran module"
git push origin intern/1-lowongan-rekrutmen
```

Buat Pull Request di GitHub:
- **From:** `intern/1-lowongan-rekrutmen`
- **To:** `development`
- **Judul:** `feat: complete rekrutmen mitra card and admin lamaran module`

---

## Referensi Kode

| Kebutuhan | Lihat di |
|---|---|
| Contoh card component | `modules/lowongan-diluar/components/CardLowonganDiluar.tsx` |
| Contoh admin table | `modules/admin/lowongan/components/lowongan-table.tsx` |
| Contoh admin hook | `hooks/admin/lowongan/` |
| Contoh mock data | `hooks/admin/lowongan/constant.ts` |
| Pattern useQuery | `hooks/admin/lowongan/hook.ts` |
