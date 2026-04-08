# ASSIGNMENT Intern 5 — Visa, Akomodasi & Perjalanan Asuransi

**Branch:** `intern/5-visa-perjalanan`
**PR ke:** `development`

---

## Setup

```bash
git checkout intern/5-visa-perjalanan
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

❌ JANGAN UBAH baris // Uncomment when API ready
```

---

## Status Halaman Saat Ini

| Halaman | Kondisi |
|---|---|
| `/visa-izin-tinggal` | ⚠️ Perlu dicek dan dilengkapi |
| `/visa-izin-tinggal/[id]` | ⚠️ Perlu dicek |
| `/visa-izin-tinggal/proses` | ⚠️ Perlu dicek |
| `/pendampingan-tempat-tinggal` | ⚠️ Perlu dicek |
| `/pendampingan-tempat-tinggal/[id]` | ⚠️ Perlu dicek |
| `/perjalanan-asuransi` | ⚠️ Ada banyak file, perlu dicek |
| `/admin/visa` | ✅ Ada CRUD |
| `/admin/akomodasi` | ⚠️ Partial |
| `/admin/perjalanan` | ⚠️ Partial |

---

## Tahapan Kerjaan

### Tahap 1 — Audit Semua Halaman

Login: `user@kerjadiluar.id` / `user123`

Buka satu per satu dan catat temuannya:

**Visa:**
- [ ] `/visa-izin-tinggal` — apakah list tipe visa tampil?
- [ ] `/visa-izin-tinggal/[id]` — apakah detail visa tampil (persyaratan, biaya)?
- [ ] `/visa-izin-tinggal/proses` — apakah progress pengajuan tampil?

**Akomodasi:**
- [ ] `/pendampingan-tempat-tinggal` — apakah list akomodasi tampil?
- [ ] `/pendampingan-tempat-tinggal/[id]` — apakah detail tampil?

**Perjalanan:**
- [ ] `/perjalanan-asuransi` — apakah info tampil?
- [ ] `/perjalanan-asuransi/detail/[id]` — tampil?
- [ ] `/perjalanan-asuransi/booking/[id]` — form booking tampil?

---

### Tahap 2 — Perbaiki Visa

Buka `modules/visa-izin-tinggal/`. Lihat semua file yang ada.

Pastikan `/visa-izin-tinggal` menampilkan **dua section**:

**Section 1 — Info Tipe Visa (untuk semua user)**
```
Tab: Jepang | Korea

Card tiap tipe visa:
- Nama visa
- Deskripsi singkat
- Estimasi proses (3-4 minggu)
- Persyaratan utama (3-4 poin)
- Tombol "Lihat Detail"
```

**Section 2 — Status Pengajuan (jika user sudah apply)**
```
Progress 5 langkah:
[1] Pengajuan → [2] Verifikasi Dokumen → [3] Proses Kedutaan → [4] Keputusan → [5] Visa Diterima

Tiap step: label + tanggal + status (done/current/pending)
```

Jika belum ada mock data → buat di `hooks/visa-izin-tinggal/constant.ts`:
```ts
export const DUMMY_TIPE_VISA = [
  {
    id: 'v-1',
    nama: 'Specified Skilled Worker (SSW)',
    negara: 'JP',
    deskripsi: 'Visa untuk pekerja dengan keahlian khusus di 14 sektor industri Jepang.',
    estimasiProses: '4-6 minggu',
    biaya: 2500000,
    persyaratan: ['Lulus tes SSW', 'Sertifikat bahasa Jepang', 'Kontrak kerja dari perusahaan'],
  },
  // tambah 2-3 lagi
];

export const DUMMY_PENGAJUAN_VISA = {
  tipeVisa: 'Specified Skilled Worker',
  negara: 'JP',
  status: 'in-process',
  stepSaatIni: 3,
  steps: [
    { step: 1, label: 'Pengajuan Diterima', status: 'done', tanggal: '2026-03-10' },
    { step: 2, label: 'Verifikasi Dokumen', status: 'done', tanggal: '2026-03-15' },
    { step: 3, label: 'Proses di Kedutaan', status: 'current' },
    { step: 4, label: 'Keputusan', status: 'pending' },
    { step: 5, label: 'Visa Diterima', status: 'pending' },
  ],
};
```

---

### Tahap 3 — Perbaiki Akomodasi

Buka `modules/pendampingan-tempat-tinggal/`.

Pastikan list akomodasi tampil dengan card grid:
```
Card tiap akomodasi:
- Thumbnail / placeholder image
- Nama
- Tipe badge: Asrama / Share House / Apartemen
- Kota, Negara
- Biaya per bulan (atau "GRATIS")
- Fasilitas icons (WiFi, Dapur, AC, dll)
- Unit tersedia
- Tombol "Lihat Detail"
```

Filter:
- Negara: Jepang | Korea
- Tipe: Asrama | Share House | Apartemen
- Toggle: Gratis Saja

Di `/pendampingan-tempat-tinggal/[id]` pastikan ada:
- Info lengkap
- Fasilitas list
- Tombol "Ajukan Booking" → submit form sederhana

Buat mock data jika belum ada:
```ts
export const DUMMY_AKOMODASI = [
  {
    id: 'ak-1',
    nama: 'Asrama Sakura House',
    tipe: 'asrama',
    negara: 'JP',
    kota: 'Tokyo',
    biayaPerBulan: 45000,
    mataUang: 'JPY',
    isFree: false,
    fasilitas: ['WiFi', 'Dapur Bersama', 'AC', 'Laundry'],
    kapasitas: 30,
    unitTersedia: 5,
  },
  // tambah 4-5 lagi
];
```

---

### Tahap 4 — Perbaiki Perjalanan & Asuransi

Buka `modules/perjalanan-asuransi/`. Ada 11 file — cek mana yang sudah berfungsi.

Pastikan `/perjalanan-asuransi` menampilkan **dua section**:

**Section 1 — Tiket Perjalanan**
```
Jika sudah ada tiket:
- Rute: Jakarta → Tokyo
- Maskapai, Tanggal Berangkat
- Nomor Tiket
- Status badge

Jika belum ada tiket:
- "Tiket belum tersedia. Admin akan menghubungi Anda."
```

**Section 2 — Asuransi**
```
Jika sudah ada asuransi aktif:
- Nama paket, Provider
- Coverage list
- Berlaku sampai

Jika belum ada:
- Grid card paket asuransi yang tersedia
- Tombol "Pilih Paket" → /perjalanan-asuransi/paket-booking/[id]
```

---

### Tahap 5 — Cek Admin Modules

Login admin: `admin@kerjadiluar.id` / `admin123`

- [ ] `/admin/visa` — CRUD berfungsi?
- [ ] `/admin/akomodasi` — berfungsi? (partial — lengkapi jika kurang)
- [ ] `/admin/perjalanan` — berfungsi? (partial — lengkapi jika kurang)

Untuk yang masih partial, ikuti pattern dari `/admin/lowongan/` atau `/admin/visa/`.

---

### Tahap 6 — Build & PR

```bash
yarn build

git add modules/visa-izin-tinggal/ modules/pendampingan-tempat-tinggal/ \
        modules/perjalanan-asuransi/ hooks/visa-izin-tinggal/ \
        modules/admin/visa/ modules/admin/akomodasi/ modules/admin/perjalanan/

git commit -m "feat(visa-perjalanan): lengkapi halaman visa, akomodasi, perjalanan"
git push origin intern/5-visa-perjalanan
```

---

## API Endpoints yang Sudah Tersedia

| Endpoint | Method | Deskripsi |
|---|---|---|
| `/api/visa` | GET | List tipe visa + pengajuan user (filter: negara) |
| `/api/visa` | POST | Ajukan visa (body: `{ tipeVisaId }`) |
| `/api/akomodasi` | GET | List akomodasi (filter: negara, tipe, is_free) |
| `/api/akomodasi/booking` | POST | Booking akomodasi (body: `{ akomodasiId, tanggalMasuk, durasi }`) |
| `/api/perjalanan` | GET | Tiket user + paket asuransi + asuransi aktif |
| `/api/admin/visa` | GET, POST | List tipe visa + pengajuan, buat tipe visa (admin) |
| `/api/admin/visa/[id]` | PATCH, DELETE | Update/hapus (admin) |
| `/api/admin/akomodasi` | GET, POST | CRUD akomodasi (admin) |
| `/api/admin/akomodasi/[id]` | PATCH, DELETE | Update/hapus akomodasi (admin) |
| `/api/admin/perjalanan` | GET, POST | List tiket + asuransi, buat baru (admin) |
| `/api/admin/perjalanan/[id]` | PATCH, DELETE | Update/hapus (admin) |

**Response format `/api/visa`:**
```json
{
  "code": 200,
  "status": "success",
  "data": {
    "tipeVisa": [{ "id": "...", "nama": "SSW", "negara": "JP", ... }],
    "pengajuan": { "id": "...", "status": "in-process", "stepSaatIni": 3, ... }
  }
}
```

**Response format `/api/perjalanan`:**
```json
{
  "code": 200,
  "status": "success",
  "data": {
    "tiket": { "rute": "Jakarta → Tokyo", "maskapai": "...", ... },
    "paketAsuransi": [...],
    "asuransiAktif": { "paketAsuransi": { "nama": "...", ... }, ... }
  }
}
```

> ⚠️ **PENTING:** Untuk sekarang, tetap pakai dummy data. Integrasi API setelah UI selesai.

---

## Expected Output (Hasil Akhir yang Diharapkan)

### User Side
1. **`/visa-izin-tinggal`** — Dua section:
   - **Section 1 — Info Tipe Visa:** Tab Jepang | Korea, card tiap tipe visa (nama, deskripsi, estimasi proses, persyaratan, tombol detail)
   - **Section 2 — Status Pengajuan:** Progress stepper 5 langkah (Pengajuan → Verifikasi → Proses Kedutaan → Keputusan → Visa Diterima), tiap step ada label + tanggal + status
   - Loading skeleton + responsive

2. **`/pendampingan-tempat-tinggal`** — Card grid akomodasi:
   - Filter: Negara (JP/KR), Tipe (Asrama/Share House/Apartemen), Toggle Gratis
   - Card: thumbnail, nama, tipe badge, kota, biaya/GRATIS, fasilitas icons, unit tersedia, tombol detail
   - Responsive grid

3. **`/pendampingan-tempat-tinggal/[id]`** — Detail:
   - Info lengkap + fasilitas list
   - Tombol "Ajukan Booking" → form sederhana

4. **`/perjalanan-asuransi`** — Dua section:
   - **Section 1 — Tiket:** Info tiket (rute, maskapai, tanggal, nomor tiket) atau "Belum tersedia"
   - **Section 2 — Asuransi:** Asuransi aktif atau grid card paket asuransi + tombol "Pilih Paket"

### Admin Side
5. **`/admin/visa`** — CRUD tipe visa + list pengajuan
6. **`/admin/akomodasi`** — CRUD akomodasi
7. **`/admin/perjalanan`** — CRUD tiket + paket asuransi

### Screenshot Checklist
- [ ] `/visa-izin-tinggal` — card tipe visa + progress stepper
- [ ] `/pendampingan-tempat-tinggal` desktop — grid card + filter
- [ ] `/pendampingan-tempat-tinggal` mobile — 1 kolom
- [ ] `/perjalanan-asuransi` — section tiket + asuransi
- [ ] `/admin/visa` — tabel pengajuan

---

## Referensi Kode

| Kebutuhan | Lihat di |
|---|---|
| Contoh progress bar step | `app/visa-izin-tinggal/proses/` |
| Contoh card | `modules/lowongan-diluar/components/` |
| Contoh admin CRUD | `modules/admin/visa/` |
| Pattern filter | `modules/pelatihan/module.tsx` |
