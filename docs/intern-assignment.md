# Pembagian Tugas Magang — Kerjadiluar Admin Panel

## Tim
| No | Nama | Modul | Branch |
|---|---|---|---|
| 1 | Intern 1 | Lowongan + Matching & CV | `feat/lowongan-matching` |
| 2 | Intern 2 | Rekrutmen Mitra + Pelatihan | `feat/rekrutmen-pelatihan` |
| 3 | Intern 3 | Program Persiapan + Tes & Sertifikasi | `feat/program-tes` |
| 4 | Intern 4 | Wawancara + Kontrak | `feat/wawancara-kontrak` |
| 5 | Intern 5 | Visa + Perjalanan & Asuransi + Akomodasi | `feat/visa-perjalanan-akomodasi` |
| 6 | Intern 6 | Pembiayaan + Komunitas + Bantuan Darurat | `feat/pembiayaan-komunitas-darurat` |

> **Note:** Dashboard + Peserta (Phase 2) sudah dikerjakan sebagai golden example. Pembekalan, Repatriasi, Konten, Paket, dan Superadmin features dikerjakan setelah modul utama selesai.

---

## Detail Per Intern

### Intern 1: Lowongan + Matching & CV

**Modul 1: Kelola Lowongan (`/lowongan`)**
Spec: Section 6.4

| No | Task | Output | Estimasi |
|---|---|---|---|
| 1 | Types (`hooks/lowongan/type.d.ts`) | TLowongan, TLowonganFilters | 0.5 hari |
| 2 | Mock data (`hooks/lowongan/constant.ts`) | 15 lowongan realistis | 0.5 hari |
| 3 | Hooks (`hooks/lowongan/hook.ts` + `request.ts` + `index.ts`) | useLowongan, useLowonganDetail, useCreateLowongan, useUpdateLowongan, useDeleteLowongan | 1 hari |
| 4 | List page (`modules/lowongan/module.tsx` + components) | Tabel + search + filter (negara, tipe, status) + pagination | 2 hari |
| 5 | Form create/edit (`modules/lowongan/components/lowongan-form.tsx`) | Form dengan dynamic requirements list + validasi | 2 hari |
| 6 | Detail page + delete (`modules/lowongan/detail/module.tsx`) | Detail info + daftar pelamar + tombol edit/hapus | 1.5 hari |
| 7 | Pages (`app/lowongan/page.tsx`, `app/lowongan/[id]/page.tsx`, `app/lowongan/create/page.tsx`) | Routing lengkap | 0.5 hari |

**Modul 2: Kelola Matching & CV (`/matching`)**
Spec: Section 6.5

| No | Task | Output | Estimasi |
|---|---|---|---|
| 8 | Types + mock data | TMatching, TCV, mock 15 matching results | 1 hari |
| 9 | Hooks | useMatchingResults, useReviewCV, useApproveMatch, useOverrideMatch | 1 hari |
| 10 | Matching results page | Tabel hasil matching (peserta, lowongan, skor, status) + filter | 2 hari |
| 11 | CV review page | Review CV peserta + catatan/skor + approve/reject | 1.5 hari |
| 12 | Pages | Routing lengkap | 0.5 hari |

**Total: ~13 hari**

---

### Intern 2: Rekrutmen Mitra + Pelatihan

**Modul 1: Kelola Rekrutmen Mitra (`/rekrutmen`)**
Spec: Section 6.6

| No | Task | Output | Estimasi |
|---|---|---|---|
| 1 | Types + mock data | TRekrutmen, 10 perusahaan mitra | 1 hari |
| 2 | Hooks | CRUD hooks | 1 hari |
| 3 | List page | Tabel + filter (negara, industri, status) + pagination | 2 hari |
| 4 | Form create/edit | Dynamic requirements + benefits list | 2 hari |
| 5 | Detail page | Info perusahaan + posisi + peserta assigned | 1 hari |
| 6 | Pages | Routing lengkap | 0.5 hari |

**Modul 2: Kelola Pelatihan (`/pelatihan`)**
Spec: Section 6.7

| No | Task | Output | Estimasi |
|---|---|---|---|
| 7 | Types + mock data | TPelatihan, 12 pelatihan (6 kategori) | 1 hari |
| 8 | Hooks | CRUD + progress peserta hooks | 1 hari |
| 9 | List page | Tabel + filter (kategori, status, gratis/berbayar) + progress bar kapasitas | 2 hari |
| 10 | Form create/edit | Upload thumbnail + validasi | 1.5 hari |
| 11 | Progress peserta | Tabel progress per peserta per pelatihan | 1 hari |
| 12 | Pages | Routing lengkap | 0.5 hari |

**Total: ~14.5 hari**

---

### Intern 3: Program Persiapan + Tes & Sertifikasi

**Modul 1: Kelola Program Persiapan (`/program-persiapan`)**
Spec: Section 6.8

| No | Task | Output | Estimasi |
|---|---|---|---|
| 1 | Types + mock data | TProgram, 10 program | 1 hari |
| 2 | Hooks | CRUD hooks | 0.5 hari |
| 3 | List page | Tabel + filter (kategori, level, status) | 1.5 hari |
| 4 | Form create/edit | Upload thumbnail + validasi | 1.5 hari |
| 5 | Pages | Routing lengkap | 0.5 hari |

**Modul 2: Kelola Tes & Sertifikasi (`/tes-sertifikasi`)**
Spec: Section 6.9

| No | Task | Output | Estimasi |
|---|---|---|---|
| 6 | Types + mock data | TTes, TTesPeserta, 10 tes + 30 hasil | 1 hari |
| 7 | Hooks | CRUD + hasil peserta hooks | 1 hari |
| 8 | List page | Tabel + filter (tipe, level, wajib/opsional, status) | 2 hari |
| 9 | Form create/edit | Toggle wajib, gratis + validasi | 1.5 hari |
| 10 | Detail + hasil peserta | Tabel hasil (skor, lulus/tidak) + export CSV | 2 hari |
| 11 | Pages | Routing lengkap | 0.5 hari |

**Total: ~13 hari**

---

### Intern 4: Wawancara + Kontrak

**Modul 1: Kelola Wawancara (`/wawancara`)**
Spec: Section 6.10

| No | Task | Output | Estimasi |
|---|---|---|---|
| 1 | Types + mock data | TWawancara, 15 jadwal wawancara | 1 hari |
| 2 | Hooks | CRUD + updateResult + cancel hooks | 1 hari |
| 3 | List page | Tabel + filter (status, tipe) + pagination | 2 hari |
| 4 | Form jadwalkan | Searchable peserta dropdown + date/time picker | 2 hari |
| 5 | Detail + update hasil | Set passed/failed + catatan + batalkan | 1.5 hari |
| 6 | Pages | Routing lengkap | 0.5 hari |

**Modul 2: Kelola Kontrak (`/kontrak`)**
Spec: Section 6.11

| No | Task | Output | Estimasi |
|---|---|---|---|
| 7 | Types + mock data | TKontrak (program + kerja LN), 12 kontrak | 1 hari |
| 8 | Hooks | CRUD + upload + status update hooks | 1 hari |
| 9 | List page | Tabel + filter status (6 status) + 2 tab (program/kerja LN) | 2 hari |
| 10 | Form create | Upload PDF + dynamic benefits | 1.5 hari |
| 11 | Detail + timeline status | Visual timeline draft→review→signature→active→completed | 1.5 hari |
| 12 | Pages | Routing lengkap | 0.5 hari |

**Total: ~15 hari**

---

### Intern 5: Visa + Perjalanan & Asuransi + Akomodasi

**Modul 1: Kelola Visa & Perizinan (`/visa`)**
Spec: Section 6.12

| No | Task | Output | Estimasi |
|---|---|---|---|
| 1 | Types + mock data | TVisa, TVisaType, 8 tipe visa + 15 pengajuan | 1 hari |
| 2 | Hooks | CRUD tipe visa + pengajuan + review hooks | 1 hari |
| 3 | List page + statistik | Stat cards (pending/in-process/approved/rejected) + tabel pengajuan | 2 hari |
| 4 | Detail + review dokumen | Review dokumen visa + update status + timeline | 2 hari |
| 5 | Pages | Routing lengkap | 0.5 hari |

**Modul 2: Kelola Perjalanan & Asuransi (`/perjalanan`)**
Spec: Section 6.14

| No | Task | Output | Estimasi |
|---|---|---|---|
| 6 | Types + mock data | TPerjalanan, TAsuransi, 10+10 data | 1 hari |
| 7 | Hooks | Status update + list hooks | 0.5 hari |
| 8 | List page (2 tab) | Tab Perjalanan + Tab Asuransi + filter + pagination | 2 hari |
| 9 | Detail + timeline | Detail perjalanan + timeline status | 1 hari |
| 10 | Pages | Routing lengkap | 0.5 hari |

**Modul 3: Kelola Akomodasi (`/akomodasi`)**
Spec: Section 6.13

| No | Task | Output | Estimasi |
|---|---|---|---|
| 11 | Types + mock data | TAkomodasi, 10 akomodasi | 0.5 hari |
| 12 | Hooks | CRUD hooks | 0.5 hari |
| 13 | List page | Tabel + badge ketersediaan (hijau/oranye/merah) | 1.5 hari |
| 14 | Form create/edit | Dynamic fasilitas list + multi image upload | 1.5 hari |
| 15 | Pages | Routing lengkap | 0.5 hari |

**Total: ~15 hari**

---

### Intern 6: Pembiayaan + Komunitas + Bantuan Darurat

**Modul 1: Kelola Pembiayaan (`/pembiayaan`)**
Spec: Section 6.16

| No | Task | Output | Estimasi |
|---|---|---|---|
| 1 | Types + mock data | TSkema, TPengajuan, 5 skema + 15 pengajuan | 1 hari |
| 2 | Hooks | CRUD skema + review pengajuan hooks | 1 hari |
| 3 | List page (2 tab) | Tab Skema (card grid) + Tab Pengajuan (tabel) | 2 hari |
| 4 | Form skema + review pengajuan | Dynamic syarat list + approve/reject | 2 hari |
| 5 | Pages | Routing lengkap | 0.5 hari |

**Modul 2: Kelola Komunitas (`/komunitas`)**
Spec: Section 6.18

| No | Task | Output | Estimasi |
|---|---|---|---|
| 6 | Types + mock data | TKomunitas, TPost, 5 grup + 20 posts | 1 hari |
| 7 | Hooks | CRUD + moderasi hooks | 0.5 hari |
| 8 | List page | Card grid komunitas + filter | 1.5 hari |
| 9 | Form + detail moderasi | CRUD komunitas + hide/flag/delete post | 2 hari |
| 10 | Pages | Routing lengkap | 0.5 hari |

**Modul 3: Kelola Bantuan Darurat (`/bantuan-darurat`)**
Spec: Section 6.19

| No | Task | Output | Estimasi |
|---|---|---|---|
| 11 | Types + mock data | TEmergencyContact, TEmergencyReport, 6 kontak + 10 laporan | 1 hari |
| 12 | Hooks | CRUD kontak + handle laporan hooks | 0.5 hari |
| 13 | List page (2 tab) | Tab Kontak (card grid) + Tab Laporan (tabel) | 2 hari |
| 14 | Detail laporan | Update status + catatan penanganan | 1 hari |
| 15 | Pages | Routing lengkap | 0.5 hari |

**Total: ~17 hari**

---

## Timeline

| Minggu | Aktivitas |
|---|---|
| Minggu 1 | Setup + baca spec + pelajari golden example (peserta) |
| Minggu 2-3 | Kerjakan modul pertama (types → mock → hooks → UI → pages) |
| Minggu 4-5 | Kerjakan modul kedua |
| Minggu 5-6 | Kerjakan modul ketiga (jika ada) + review + fix |
| Minggu 6 | PR review + merge + integration testing |

## Checklist Sebelum PR

- [ ] Semua types lengkap, tidak ada `any`
- [ ] Mock data realistis (nama Indonesia, data masuk akal)
- [ ] Hooks berfungsi (useQuery untuk read, useMutation untuk write)
- [ ] List page: search + filter + pagination berfungsi
- [ ] Detail page: semua info tampil
- [ ] Form: validasi berfungsi, submit berfungsi
- [ ] Loading skeleton ada di setiap page
- [ ] Error state ada di setiap page
- [ ] Responsive (cek di mobile, tablet, desktop)
- [ ] `yarn kd-admin:build` sukses tanpa error
- [ ] Commit messages sesuai convention
