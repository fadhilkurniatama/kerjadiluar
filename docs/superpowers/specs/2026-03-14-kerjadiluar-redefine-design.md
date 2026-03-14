# Kerjadiluar — Platform Redefine Design Spec

**Tanggal:** 2026-03-14
**Status:** Draft
**Versi:** 1.1 (post-review fixes)

---

## 1. Overview

**Kerjadiluar** adalah platform persiapan dan penempatan tenaga kerja Indonesia ke Jepang & Korea Selatan. Model bisnis freemium (gratis + paket berbayar).

**Tech Stack:**
- Next.js 14 (App Router) + TypeScript
- Recoil + TanStack React Query
- NextAuth.js (Google OAuth + Credentials)
- Tailwind CSS + NextUI
- Socket.io (real-time chat & notifikasi)
- Axios + token interceptors

**Apps:**
- `apps/kd` — User-facing app (migrasi dari `apps/kg`)
- `apps/kd-admin` — Admin panel (migrasi dari `apps/kg-admin`)

**Catatan Migrasi:** Codebase saat ini menggunakan `apps/kg` dan `apps/kg-admin` (warisan KampusGratis). Migrasi ke `kd` dilakukan di Sprint 1 bersamaan dengan cleanup modul KampusGratis. Semua modul KG yang tidak relevan (user, article, pengajuan, rencana-studi, nilai-sertifikat, matakuliah, fakultas, dll) dihapus. Route namespace yang bentrok (seperti `/administrasi` yang sebelumnya dipakai untuk bootcamp/perkuliahan) di-clear dan di-reassign untuk fitur Kerjadiluar.

**Terminologi Mapping (lama → baru):**
| Codebase Lama | Spec Baru |
|---|---|
| `lowongan-diluar` | `lowongan` |
| `rekrutmen-kerjasama` | `rekrutmen` |
| `wawancara-persetujuan` | `wawancara` |
| `mahasiswa` (user role) | `peserta` |
| `kg` / `kg-admin` | `kd` / `kd-admin` |

---

## 2. Role System

| Role | App | Deskripsi |
|---|---|---|
| Guest | `kd` | Pengunjung belum login. Bisa browse halaman publik. |
| User (Peserta) | `kd` | Calon pekerja yang mendaftar, ikut pelatihan, melamar, sampai bekerja di LN. |
| Admin | `kd-admin` | Mengelola semua data operasional platform. |
| Superadmin | `kd-admin` | Semua akses Admin + kelola admin users + pengaturan sistem + laporan + audit log. |

---

## 3. Pipeline 14 Tahap User Journey

```
1. Daftar
2. Pelatihan Gratis (Bahasa, Budaya Kerja, CV & Resume, Interview, Portofolio)
3. Lihat Lowongan Kerja di Luar Negeri
4. Daftar & Upload CV
5. Match (Semi-otomatis: sistem suggest + admin approve)
6. Test & Interview Awal
7. Kontrak Program (dengan platform)
8. Pembekalan & Sertifikasi hingga lulus
9. Program Upgrade Diri + Test & Interview oleh Perusahaan LN
10. Kontrak Kerja dengan Perusahaan LN
11. Administrasi, Asuransi, Perizinan & Tiket Perjalanan
12. Berangkat & Bekerja di LN + Komunitas + Emergency Assistance + Customer Care
13. Kontrak Habis
14. Pulang ke Indonesia
```

**Trigger awal:** Pengunjung melihat iklan lowongan → mengunjungi kerjadiluar.id

### 3.1 Pipeline Failure & Rejection Paths

Tidak semua peserta berhasil melewati setiap tahap. Berikut alur jika gagal/ditolak:

| Tahap | Kondisi Gagal | Aksi |
|---|---|---|
| 1. Daftar | Pendaftaran ditolak admin (data tidak valid) | Notifikasi alasan penolakan + bisa daftar ulang setelah perbaiki data |
| 2. Pelatihan | Tidak lulus pelatihan | Bisa mengulang pelatihan yang sama (max 3x). Tidak bisa lanjut ke tahap 3 sampai lulus |
| 4. Upload CV | CV ditolak admin (kualitas rendah) | Notifikasi feedback + bisa upload ulang CV yang diperbaiki |
| 5. Match | Tidak ada lowongan yang cocok | Notifikasi "Belum ada lowongan cocok" + sistem otomatis re-match saat ada lowongan baru. Peserta bisa update CV untuk meningkatkan peluang |
| 6. Test & Interview Awal | Tidak lulus tes / gagal interview | Notifikasi hasil + bisa retake tes setelah cooldown 14 hari. Interview bisa dijadwalkan ulang max 2x |
| 8. Pembekalan | Tidak lulus pembekalan | Bisa mengulang modul yang gagal. Tidak bisa lanjut ke tahap 9 sampai semua modul lulus |
| 9. Interview Perusahaan LN | Ditolak perusahaan | Notifikasi + kembali ke tahap 5 (re-match ke lowongan lain). Riwayat interview tetap tercatat |
| 11. Visa | Visa ditolak | Notifikasi alasan + admin bantu re-apply atau ganti tipe visa. Peserta tetap di tahap 11 |

**Prinsip:** Peserta tidak pernah "dibuang" dari sistem. Jika gagal, mereka di-loop kembali ke tahap yang relevan dengan guidance yang jelas.

---

## 4. Halaman Publik (Guest — Tanpa Login)

### 4.1 Landing Page (`/`)
- Hero banner + statistik (jumlah peserta, lowongan, negara tujuan)
- Section "Fitur Unggulan" — grid card fitur dengan icon + deskripsi + link
- Section "Cara Kerja" — simplified timeline 14 tahap
- Section "Paket Harga" — preview pricing cards
- Section "Testimoni" — review dari peserta/alumni
- Section "Perusahaan Mitra" — logo rekrutmen
- CTA Daftar Sekarang

### 4.2 Halaman Publik (browse tanpa login, aksi butuh login)

| Path | Halaman | Isi |
|---|---|---|
| `/lowongan` | Lowongan Kerja | Browse + search + filter (negara, tipe, gaji). Detail bisa dilihat, tombol Lamar butuh login |
| `/pelatihan` | Pelatihan | Browse pelatihan gratis & berbayar. Filter kategori + level |
| `/rekrutmen` | Rekrutmen Mitra | Info perusahaan mitra Jepang/Korea. Posisi tersedia |
| `/program-persiapan` | Program Persiapan | Program upgrade diri. Filter kategori + level |
| `/solusi-lengkap` | Solusi Lengkap | Panduan step-by-step per masalah/tahap |
| `/visa-izin-tinggal` | Visa & Izin Tinggal | Info tipe visa Jepang/Korea + persyaratan dokumen |
| `/pendampingan-tempat-tinggal` | Akomodasi | Info tempat tinggal di LN (asrama/share house/apartemen) |
| `/pembiayaan` | Pembiayaan | Info skema cicilan/beasiswa/sponsor |
| `/paket` | Pilihan Paket | Pricing cards + perbandingan fitur |
| `/cara-kerja` | Cara Kerja | Timeline visual 14 tahap pendaftaran sampai bekerja |

### 4.3 Auth

| Path | Halaman |
|---|---|
| `/auth/login` | Login (email + password, Google OAuth) |
| `/auth/register` | Registrasi + email verification wajib + pilih paket (opsional) |
| `/auth/forgot-password` | Reset password |
| `/auth/verify-email` | Verifikasi email (link dari email) |

---

## 5. Fitur User (Peserta — Setelah Login)

### 5.1 Navbar User

```
Logo | Dashboard | Lowongan | Pelatihan | Layanan ▼ | Lainnya ▼ | 🔔 [Avatar ▼]

Layanan ▼                      Lainnya ▼              Avatar ▼
├── Rekrutmen Mitra             ├── Komunitas           ├── Profil & Administrasi
├── Program Persiapan           ├── Bantuan Darurat     ├── CV & Portofolio
├── Visa & Izin Tinggal        ├── Customer Care       ├── Kontrak Saya
├── Akomodasi                   ├── Solusi Lengkap      ├── Paket & Pembayaran
├── Pembiayaan                  └── Cara Kerja          ├── Pengaturan
├── Tes & Sertifikasi                                  └── Logout
├── Wawancara
├── Pembekalan
└── Perjalanan & Asuransi
```

### 5.2 Dashboard Pribadi (`/dashboard`)
- **Pipeline tracker visual** — horizontal stepper di atas dashboard. 14 step circles connected by lines. Step selesai: circle hijau + checkmark. Step aktif: circle biru + pulse animation. Step belum: circle gray + dashed line. Klik step selesai: bisa revisit halaman terkait. Tidak bisa skip ahead (step harus sequential).
- Stat cards: dokumen lengkap X/7, pelatihan selesai X/Y, skor tes terakhir
- Notifikasi terbaru (jadwal wawancara, status visa, pengumuman)
- Shortcut ke fitur yang relevan dengan tahap saat ini (dynamic berdasarkan pipeline step aktif)
- Checklist kesiapan keberangkatan (paspor, visa, tiket, asuransi, dll)

### 5.3 Tahap 1-2: Pendaftaran & Pelatihan

**Profil & Administrasi (`/administrasi`)**
- 4 tab: Data Pribadi + Informasi Keluarga + Dokumen & Berkas + Riwayat Perubahan
- Tab Data Pribadi: form (Nama, NIK, Tempat/Tanggal Lahir, Jenis Kelamin, Alamat, No HP, Email, Pas Foto)
- Tab Keluarga: form (Nama Ayah/Ibu, Pekerjaan Ortu, No HP Keluarga, Alamat, Kontak Darurat)
- Tab Dokumen: upload drag-and-drop 7 jenis (Paspor, Ijazah, Sertifikat Bahasa, SKCK, Surat Sehat, CV, Foto)
- Tab Riwayat: tabel log perubahan data

**Pelatihan (`/pelatihan`)**
- Browse & ikut pelatihan
- Kategori: Bahasa Jepang, Bahasa Korea, Budaya Kerja, Pembuatan CV & Resume, Interview, Portofolio
- Progress bar per pelatihan
- Sertifikat digital setelah selesai
- Detail: thumbnail, instruktur, durasi, jadwal, kapasitas

**Program Persiapan (`/program-persiapan`)**
- Program upgrade diri tambahan
- Filter: kategori (Bahasa/Teknis/Softskill) + level (Beginner/Intermediate) + gratis/berbayar

### 5.4 Tahap 3-5: Lowongan & Matching

**Lowongan Kerja (`/lowongan`)**
- Browse + search + filter (negara, tipe kontrak, gaji, status)
- Card grid responsive
- Detail: deskripsi, persyaratan, gaji, lokasi, CTA Lamar
- Setelah login: tombol Lamar aktif, tracking status lamaran

**CV & Portofolio (`/cv`)**
- Upload/manage CV dan portofolio
- Lihat hasil matching dari sistem (lowongan yang cocok)
- Status matching: matched/not matched/pending review admin
- Jika tidak match: notifikasi "Belum ada lowongan cocok" + tips perbaiki CV + auto re-match saat lowongan baru masuk

**Matching Criteria (Semi-otomatis):**
Sistem mencocokkan peserta ke lowongan berdasarkan:
1. Negara tujuan (Jepang/Korea) — wajib cocok
2. Bahasa (sertifikat bahasa Jepang/Korea level) — skor bobot 30%
3. Skill/keahlian dari CV vs requirements lowongan — keyword matching, bobot 30%
4. Pengalaman kerja relevan — bobot 20%
5. Preferensi tipe kontrak (full-time/contract) — bobot 10%
6. Range gaji yang diharapkan vs yang ditawarkan — bobot 10%
Hasil: skor matching 0-100%. Threshold minimum 60% untuk di-suggest ke admin. Admin review dan approve/reject final.

**Rekrutmen Mitra (`/rekrutmen`)**
- Info perusahaan mitra Jepang/Korea
- Posisi tersedia per perusahaan
- Requirements & benefits preview
- Apply ke perusahaan

### 5.5 Tahap 6-9: Seleksi & Pembekalan

**Tes & Sertifikasi (`/tes-sertifikasi`)**
- Daftar tes yang tersedia (Bahasa, Teknis, Keahlian)
- Lihat jadwal tes berikutnya
- Lihat hasil & skor setelah tes
- Download sertifikat digital
- Badge Wajib/Opsional per tes

**Wawancara (`/wawancara`)**
- Lihat jadwal wawancara (awal + perusahaan LN)
- Konfirmasi kehadiran
- Info: tanggal, jam, tipe (online/offline), lokasi/link meeting
- Lihat hasil wawancara (passed/failed/pending)

**Kontrak Program (`/kontrak`)**
- Lihat kontrak dengan platform
- Detail: durasi, terms, benefit
- Download PDF kontrak
- Status: draft → review → signature → active

**Pembekalan (`/pembekalan`)**
- Modul pembekalan: Orientasi Perusahaan, Etika Kerja, K3 Safety, Hak & Kewajiban Pekerja
- Progress tracker per modul
- Checklist kesiapan keberangkatan (centang interaktif + progress ring)
- Sertifikasi setelah lulus semua modul

### 5.6 Tahap 10-12: Kontrak, Keberangkatan & Bekerja

**Kontrak Kerja LN (`/kontrak-kerja`)**
- Lihat kontrak dengan perusahaan LN
- Detail: perusahaan, posisi, gaji, benefit, durasi, tanggal mulai-selesai
- Download PDF kontrak

**Visa & Izin Tinggal (`/visa-izin-tinggal`)**
- Info tipe visa per negara + persyaratan dokumen
- Status pengajuan visa pribadi (pending/in-process/approved/rejected)
- Checklist dokumen visa

**Perjalanan & Asuransi (`/perjalanan-asuransi`)**
- Info tiket perjalanan (rute, maskapai, tanggal)
- Info asuransi aktif (coverage, premi, masa berlaku)
- Checklist keberangkatan

**Akomodasi (`/pendampingan-tempat-tinggal`)**
- Info tempat tinggal di LN (asrama/share house/apartemen)
- Fasilitas, biaya, ketersediaan
- Ajukan booking

**Komunitas (`/komunitas`)**
- Gabung grup (Komunitas Jepang, Komunitas Korea, Alumni)
- Forum diskusi: posting, like, comment
- Info anggota grup

### 5.7 Tahap 12-14: Support & Kepulangan

**Bantuan Darurat (`/bantuan-darurat`)**
- Emergency contacts per jenis (Medis, Hukum, Kecelakaan, Kehilangan Dokumen, Kekerasan)
- SOS button: tombol besar merah dengan pulse animation. Klik → buka modal pilih jenis bantuan → setelah pilih → trigger `tel://` call ke nomor darurat terkait (mobile) atau tampilkan nomor + WhatsApp deeplink (desktop). Fallback: WhatsApp deeplink selalu tersedia di semua platform.
- FAQ panduan darurat per jenis masalah
- Click-to-call (`tel://`) + WhatsApp deeplink (`https://wa.me/...`)

**Customer Care (`/customer-care`)**
- Chat real-time dengan admin (Socket.io client component)
- Chat features: history persisted di server, typing indicator, read receipts, file/image sharing (max 5MB), auto-reconnect on disconnect
- Buat tiket support (jika chat tidak tersedia atau butuh follow-up formal)
- Tracking status tiket (open/in-progress/resolved)
- FAQ umum
- Well-Being Check-in: notifikasi periodik (2 minggu sekali) muncul di dashboard peserta yang sudah di tahap 12 (Bekerja di LN). Form singkat: "Bagaimana kondisi Anda?" (rating 1-5) + textarea opsional. Hasil dikirim ke admin Well-Being Monitor.

**Solusi Lengkap (`/solusi-lengkap`)**
- Panduan step-by-step per masalah/tahap
- Accordion expand dengan mini timeline steps

**Pembiayaan (`/pembiayaan`)**
- Info skema: Cicilan, Beasiswa, Sponsor Perusahaan
- Syarat & ketentuan per skema
- Ajukan pembiayaan
- Tracking status pengajuan

**Repatriasi / Kepulangan (`/repatriasi`)**
- Muncul di navbar user saat peserta di tahap 13 (Kontrak Habis) atau 14 (Pulang)
- Contract expiry countdown (berapa hari lagi kontrak berakhir)
- Checklist kepulangan (tiket pulang, dokumen, exit clearance, dll)
- Form exit interview (evaluasi pengalaman kerja di LN)
- Akses alumni community setelah pulang
- Download sertifikat pengalaman kerja

**Sertifikat Saya (`/sertifikat`)**
- Galeri semua sertifikat digital yang diperoleh peserta (dari pelatihan, tes, pembekalan, pengalaman kerja)
- Download per sertifikat atau download semua (ZIP)
- Share ke LinkedIn / media sosial

### 5.8 Cross-cutting Features

| Fitur | Isi |
|---|---|
| Notifikasi | Bell icon di navbar + dropdown 10 terbaru + halaman `/notifikasi` semua notifikasi |
| Paket & Pembayaran | Lihat paket aktif, upgrade paket, riwayat pembayaran |
| Pengaturan Akun | Ubah password, foto profil, preferensi notifikasi |
| Sertifikat Saya | Galeri semua sertifikat (pelatihan, tes, pembekalan, kerja). Download/share |

---

## 6. Fitur Admin Panel (`apps/kd-admin`)

### 6.1 Sidebar Admin

```
Dashboard
─────────────────
KELOLA DATA
├── Peserta
├── Lowongan
├── Matching & CV
├── Rekrutmen Mitra
─────────────────
PELATIHAN & TES
├── Pelatihan
├── Program Persiapan
├── Tes & Sertifikasi
├── Pembekalan
─────────────────
PROSES & KONTRAK
├── Wawancara
├── Kontrak
├── Visa & Perizinan
├── Perjalanan & Asuransi
├── Akomodasi
─────────────────
SUPPORT
├── Komunitas
├── Bantuan Darurat
├── Customer Care
├── Repatriasi
─────────────────
KONTEN
├── Cara Kerja
├── Solusi Lengkap
─────────────────
KEUANGAN
├── Paket & Pembayaran
├── Pembiayaan
─────────────────
SISTEM (Superadmin)
├── Laporan & Export
├── Pengaturan
├── Kelola Admin
├── Notifikasi Broadcast
├── Audit Log
```

### 6.2 Dashboard Admin (`/dashboard`)
- Stat cards: Total Peserta, Lowongan Aktif, Visa Dalam Proses, Sudah Berangkat
- Pipeline funnel — visualisasi 14 tahap (jumlah peserta per tahap)
- Peserta terbaru (tabel 5 terakhir)
- Alert panel (visa pending, kontrak expiring, laporan darurat baru)
- Grafik tren pendaftaran (mingguan/bulanan)

### 6.3 Kelola Peserta (`/peserta`)
- **List:** Tabel semua peserta + search + filter (tahap pipeline, negara, paket, status active/inactive/suspended) + pagination
- **Detail:** Profil lengkap + pipeline tracker visual + dokumen + riwayat aktivitas
- **Approve Pendaftaran:** Review & approve/reject pendaftaran baru
- **Update Status Pipeline:** Pindahkan peserta antar 14 tahap (modal konfirmasi + textarea alasan)
- **Verifikasi Dokumen:** Approve/reject per dokumen (paspor, ijazah, SKCK, dll) + catatan

### 6.4 Kelola Lowongan (`/lowongan`)
- **CRUD:** Create/edit/delete lowongan kerja Jepang & Korea
- **List:** Tabel + filter (negara, tipe, status open/closed) + pagination
- **Detail:** Info lengkap + daftar pelamar per lowongan
- **Form:** Judul, Perusahaan, Negara, Tipe, Deskripsi, Requirements (dynamic list), Gaji, Deadline, Status

### 6.5 Kelola Matching & CV (`/matching`)
- **Hasil Matching:** Tabel hasil matching otomatis peserta-lowongan
- **Review CV:** Review CV peserta, beri catatan/skor
- **Override:** Manual assign/reassign peserta ke lowongan
- **Approve Match:** Approve/reject hasil matching sebelum lanjut ke interview

### 6.6 Kelola Rekrutmen Mitra (`/rekrutmen`)
- **CRUD:** Create/edit/delete data perusahaan mitra
- **List:** Tabel + filter (negara, industri, status active/closed) + pagination
- **Detail:** Info perusahaan + posisi tersedia + peserta yang di-assign
- **Form:** Nama, Negara, Industri, Posisi, Gaji, Durasi Kontrak, Requirements (dynamic), Benefits (dynamic), Status

### 6.7 Kelola Pelatihan (`/pelatihan`)
- **CRUD:** Create/edit/delete pelatihan
- **Kategori:** Bahasa Jepang, Bahasa Korea, Budaya Kerja, Pembuatan CV & Resume, Interview, Portofolio
- **List:** Filter kategori, status (draft/published/archived), gratis/berbayar + pagination
- **Progress Peserta:** Tabel progress per peserta per pelatihan
- **Form:** Nama, Kategori, Deskripsi, Instruktur, Durasi, Jadwal, Kapasitas, Harga, Gratis toggle, Thumbnail, Status

### 6.8 Kelola Program Persiapan (`/program-persiapan`)
- **CRUD:** Create/edit/delete program upgrade diri
- **List:** Filter kategori, level, status + pagination
- **Form:** Nama, Kategori, Level, Deskripsi, Durasi, Total Modul, Thumbnail, Harga, Gratis toggle, Status

### 6.9 Kelola Tes & Sertifikasi (`/tes-sertifikasi`)
- **CRUD:** Create/edit/delete tes (Bahasa, Teknis, Keahlian)
- **List:** Filter tipe, level, wajib/opsional, status + pagination
- **Hasil Peserta:** Tabel hasil per peserta (skor, lulus/tidak, tanggal) + export CSV
- **Kelola Sertifikat:** Generate & manage sertifikat digital
- **Form:** Nama, Tipe, Level, Durasi, Passing Score, Biaya, Gratis toggle, Jadwal, Wajib toggle, Deskripsi, Status

### 6.10 Kelola Wawancara (`/wawancara`)
- **Jadwalkan:** Buat jadwal wawancara awal + wawancara perusahaan LN
- **List:** Filter status (scheduled/completed/cancelled), tipe (online/offline) + pagination
- **Update Hasil:** Set passed/failed + catatan
- **Batalkan:** Cancel dengan modal konfirmasi + alasan
- **Form:** Peserta (searchable), Perusahaan, Posisi, Tanggal, Jam, Tipe, Lokasi/Link, Interviewer, Catatan

### 6.11 Kelola Kontrak (`/kontrak`)
- **Kontrak Program:** CRUD kontrak peserta dengan platform
- **Kontrak Kerja LN:** CRUD kontrak peserta dengan perusahaan LN
- **List:** Filter status (draft/in-review/pending-signature/active/completed/terminated) + pagination
- **Upload Dokumen:** Upload PDF kontrak
- **Timeline Status:** Visual track draft → review → signature → active → completed
- **Form:** Peserta, Perusahaan, Posisi, Durasi, Tanggal Mulai/Selesai, Gaji, Benefits (dynamic), Dokumen PDF, Status

### 6.12 Kelola Visa & Perizinan (`/visa`)
- **CRUD Tipe Visa:** Kelola tipe visa Jepang/Korea + persyaratan dokumen (dynamic list)
- **Pengajuan Peserta:** List pengajuan + review dokumen + update status (pending → in-process → approved/rejected)
- **Statistik:** Cards total pending/in-process/approved/rejected
- **Detail:** Info peserta + info visa + dokumen review + timeline progress

### 6.13 Kelola Akomodasi (`/akomodasi`)
- **CRUD:** Create/edit/delete (asrama/share house/apartemen)
- **List:** Filter negara, tipe, status + pagination
- **Ketersediaan:** Track unit tersedia, badge warna (hijau >10 / oranye 1-10 / merah 0)
- **Form:** Nama, Tipe, Negara, Kota, Biaya, Gratis toggle, Deskripsi, Fasilitas (dynamic), Kapasitas, Unit Tersedia, Images, Status

### 6.14 Kelola Perjalanan & Asuransi (`/perjalanan`)
- **Tab Perjalanan:** Tabel peserta + rute + maskapai + tanggal + status (planned/booked/departed/arrived) + no tiket
- **Tab Asuransi:** Tabel peserta + paket + provider + premi + berlaku sampai + status (active/expired/pending)
- **Update Status:** Admin update status perjalanan per peserta
- **Detail:** Info lengkap + timeline progress perjalanan

### 6.15 Kelola Pembekalan (`/pembekalan`)
- **CRUD:** Create/edit/delete program pembekalan + modul (dynamic list, drag reorder)
- **Modul:** Orientasi Perusahaan, Etika Kerja, K3 Safety, Hak & Kewajiban Pekerja
- **Progress Peserta:** Tabel progress per peserta (progress bar, modul selesai, status)
- **Form:** Judul, Deskripsi, Status + dynamic modul list (judul, deskripsi, durasi per modul)

### 6.16 Kelola Pembiayaan (`/pembiayaan`)
- **Tab Skema:** Card grid skema (Cicilan/Beasiswa/Sponsor) + CRUD
- **Tab Pengajuan:** Tabel pengajuan peserta + filter status (pending/approved/rejected/disbursed) + pagination
- **Review Pengajuan:** Detail + approve/reject + catatan
- **Form Skema:** Nama, Tipe, Deskripsi, Syarat (dynamic), Min/Max Amount, Bunga, Status

### 6.17 Kelola Paket & Pembayaran (`/paket`)
- **CRUD Paket:** Create/edit/delete paket harga (Starter/Basic/Premium/Enterprise)
- **Card Grid:** Highlight paket popular
- **Riwayat Pembayaran:** Tabel transaksi peserta + filter + export
- **Form:** Nama, Harga, Durasi, Deskripsi, Features (dynamic, reorder), Popular toggle, Enterprise toggle, Status

### 6.18 Kelola Komunitas (`/komunitas`)
- **CRUD Komunitas:** Create/edit/delete grup (Komunitas Jepang, Korea, Alumni)
- **Moderasi Post:** Hide/flag/delete post + filter status (published/hidden/flagged)
- **Detail:** Info komunitas + feed posts + aksi moderasi

### 6.19 Kelola Bantuan Darurat (`/bantuan-darurat`)
- **Tab Kontak Darurat:** CRUD kontak per jenis (Medis, Hukum, Kecelakaan, Kehilangan Dokumen, Kekerasan) + badge 24/7
- **Tab Laporan Darurat:** Tabel laporan + filter status (reported/in-progress/resolved)
- **Detail Laporan:** Info lengkap + update status + catatan penanganan

### 6.20 Customer Care (`/customer-care`)
- **Chat Admin:** Real-time chat dengan peserta (Socket.io, client component). History persisted, typing indicator, read receipts, file sharing (max 5MB). List chat aktif + assign ke admin.
- **Tiket Support:** List tiket + assign ke admin + resolve + filter status (open/in-progress/resolved)
- **Well-Being Monitor:** Dashboard tracking kondisi peserta di tahap 12 (Bekerja di LN). Data dari form check-in periodik yang diisi peserta (rating 1-5 + catatan). Alert otomatis jika rating ≤ 2. Admin bisa follow-up via chat atau telepon.

### 6.21 Repatriasi / Kepulangan (`/repatriasi`)
- **Kelola Kepulangan:** Track peserta kontrak habis, atur tiket pulang
- **Exit Interview:** Form evaluasi sebelum pulang
- **Alumni Tracking:** Data alumni yang sudah kembali ke Indonesia

### 6.22 Kelola Konten (`/konten`)
- **Cara Daftar:** CRUD steps pendaftaran (drag reorder) + badge Wajib/Opsional
- **Solusi Lengkap:** CRUD panduan solusi per masalah/tahap + dynamic steps

---

## 7. Fitur Superadmin Only

### 7.0 RBAC — Role-Based Access Control

| Modul Admin | Admin | Superadmin |
|---|---|---|
| Dashboard | ✓ read | ✓ read |
| Peserta | ✓ read/write | ✓ read/write |
| Lowongan | ✓ CRUD | ✓ CRUD |
| Matching & CV | ✓ review/approve | ✓ review/approve |
| Rekrutmen Mitra | ✓ CRUD | ✓ CRUD |
| Pelatihan | ✓ CRUD | ✓ CRUD |
| Program Persiapan | ✓ CRUD | ✓ CRUD |
| Tes & Sertifikasi | ✓ CRUD | ✓ CRUD |
| Wawancara | ✓ CRUD | ✓ CRUD |
| Kontrak | ✓ CRUD | ✓ CRUD |
| Visa & Perizinan | ✓ CRUD | ✓ CRUD |
| Akomodasi | ✓ CRUD | ✓ CRUD |
| Perjalanan & Asuransi | ✓ read/update status | ✓ CRUD |
| Pembekalan | ✓ CRUD | ✓ CRUD |
| Pembiayaan | ✓ read/review | ✓ CRUD + approve skema |
| Paket & Pembayaran | ✗ read only | ✓ CRUD |
| Komunitas | ✓ moderasi | ✓ CRUD + moderasi |
| Bantuan Darurat | ✓ handle laporan | ✓ CRUD kontak + handle |
| Customer Care | ✓ chat + tiket | ✓ chat + tiket + well-being |
| Repatriasi | ✓ read/update | ✓ CRUD |
| Konten (Cara Kerja, Solusi) | ✓ CRUD | ✓ CRUD |
| Laporan & Export | ✗ | ✓ only |
| Pengaturan Sistem | ✗ | ✓ only |
| Kelola Admin Users | ✗ | ✓ only |
| Notifikasi Broadcast | ✗ | ✓ only |
| Audit Log | ✗ | ✓ only |

### 7.1 Kelola Admin Users (`/pengaturan/admin`)
- CRUD admin users
- Assign role: superadmin / admin / viewer
- Self-delete protection (tidak bisa hapus diri sendiri)
- Status: active/inactive

### 7.2 Pengaturan Sistem (`/pengaturan`)
- Nama Situs, Deskripsi, Logo
- Email Kontak, No Telepon, No WhatsApp
- Social Media links
- Toggle Maintenance Mode
- Toggle Registrasi Terbuka

### 7.3 Laporan & Export (`/laporan`)
- Generate laporan per tipe: Peserta, Lowongan, Visa, Kontrak, Keuangan
- Filter: date range + filter spesifik per tipe
- Format: CSV / PDF
- Download otomatis

### 7.4 Notifikasi Broadcast (`/notifikasi`)
- Kirim notifikasi massal ke semua peserta atau grup tertentu
- Notification bell di header + dropdown + halaman semua notifikasi

### 7.5 Audit Log (`/audit-log`)
- Log semua aktivitas admin (siapa, apa, kapan)
- Filter: admin, tipe aksi, tanggal
- Read-only (tidak bisa dihapus)

---

## 8. Ringkasan Jumlah Fitur

| Sisi | Jumlah Fitur |
|---|---|
| Halaman Publik (Guest) | 10 halaman + auth (4 halaman) |
| Fitur User (Peserta) | 24 fitur (22 sebelumnya + Repatriasi + Sertifikat Saya) |
| Fitur Admin | 22 modul |
| Fitur Superadmin | 5 modul tambahan |
| **Total** | **~61 fitur/modul** |

---

## 9. Flowchart Coverage Check

| Step | Flowchart | Admin | User | ✓ |
|---|---|---|---|---|
| 1 | Daftar | Approve Pendaftaran | `/auth/register` | ✓ |
| 2 | Pelatihan Gratis | Kelola Pelatihan | `/pelatihan` | ✓ |
| 3 | Iklan Lowongan | Kelola Lowongan | `/lowongan` | ✓ |
| 4 | Daftar & Upload CV | Kelola Matching & CV | `/cv` | ✓ |
| 5 | Match (Sesuai) | Approve Match | `/cv` (hasil) | ✓ |
| 5.1 | Lowongan Kerja LN | Kelola Lowongan | `/lowongan` | ✓ |
| 6 | Test & Interview Awal | Kelola Tes + Wawancara | `/tes-sertifikasi` + `/wawancara` | ✓ |
| 7 | Kontrak Program | Kelola Kontrak | `/kontrak` | ✓ |
| 8 | Pembekalan & Sertifikasi | Kelola Pembekalan | `/pembekalan` | ✓ |
| 9 | Upgrade Diri + Interview LN | Kelola Program + Wawancara | `/program-persiapan` + `/wawancara` | ✓ |
| 10 | Kontrak Kerja LN | Kelola Kontrak | `/kontrak-kerja` | ✓ |
| 11 | Administrasi & Perizinan | Kelola Visa + Perjalanan | `/visa-izin-tinggal` + `/administrasi` | ✓ |
| 12 | Berangkat & Bekerja | Kelola Perjalanan | `/perjalanan-asuransi` | ✓ |
| 12 | Komunitas | Kelola Komunitas | `/komunitas` | ✓ |
| 12 | Emergency Assistance | Kelola Bantuan Darurat | `/bantuan-darurat` | ✓ |
| 12 | Customer Care | Customer Care Admin | `/customer-care` | ✓ |
| 13 | Kontrak Habis | Repatriasi | `/kontrak-kerja` | ✓ |
| 14 | Pulang ke Indonesia | Repatriasi + Alumni | Dashboard | ✓ |

**Semua 14 tahap flowchart ter-cover 100% di kedua sisi (user + admin).**

---

## 10. Pipeline State Management

Pipeline adalah backbone platform. Setiap peserta punya field `pipelineStep` (1-14) dan `pipelineHistory[]` yang mencatat setiap perpindahan tahap.

**Data Model (high-level entities):**

```
User/Peserta
├── id, name, email, phone, gender, birthDate, address
├── pipelineStep: 1-14 (current step)
├── pipelineHistory: [{ step, enteredAt, exitedAt, exitReason }]
├── status: active/inactive/suspended
├── paket: starter/basic/premium/enterprise
├── documents: Document[]
└── role: peserta

Document
├── id, userId, type (paspor/ijazah/skck/etc)
├── fileName, fileUrl, fileSize
├── status: pending/approved/rejected
├── reviewedBy, reviewedAt, notes
└── uploadedAt

Lowongan
├── id, title, company, country (jp/kr)
├── type: full-time/contract, status: open/closed
├── salary, description, requirements[], deadline
└── postedAt

Matching
├── id, userId, lowonganId
├── score: 0-100, criteria: { bahasa, skill, experience, tipe, gaji }
├── status: suggested/approved/rejected
└── reviewedBy, reviewedAt

Pelatihan
├── id, name, category, instructor, duration
├── schedule, capacity, enrolled, price, isFree
├── thumbnail, status: draft/published/archived
└── modules: PelatihanModule[]

Tes
├── id, name, type, level, duration
├── passingScore, price, schedule, isRequired
└── status: draft/published/archived

TesPeserta
├── id, tesId, userId, score, passed, takenAt

Wawancara
├── id, userId, company, position
├── date, time, type: online/offline, location
├── status: scheduled/completed/cancelled
├── result: passed/failed/pending
└── interviewer, notes

Kontrak
├── id, userId, type: program/kerja-ln
├── company, position, duration, startDate, endDate
├── salary, benefits[], documentUrl
├── status: draft/in-review/pending-signature/active/completed/terminated
└── reviewedBy

Visa
├── id, userId, visaType, country
├── status: pending/in-process/approved/rejected
├── documents: VisaDocument[], processTime, cost
└── submittedAt, reviewedBy

Perjalanan
├── id, userId, route, airline, departureDate
├── status: planned/booked/departed/arrived
├── ticketNumber, estimatedCost
└── notes

Asuransi
├── id, userId, packageName, provider
├── coverage[], premiumMonthly, validUntil
└── status: active/expired/pending

Akomodasi
├── id, name, type: asrama/share-house/apartemen
├── country, city, monthlyFee, isFree
├── facilities[], capacity, availableUnits
└── status: active/inactive

Komunitas
├── id, name, country, description, memberCount
└── status: active/inactive

Post
├── id, komunitasId, authorId, content
├── likesCount, commentsCount
└── status: published/hidden/flagged

Pembiayaan Skema
├── id, name, type: cicilan/beasiswa/sponsor
├── terms[], minAmount, maxAmount, interestRate
└── status: active/inactive

Pengajuan Pembiayaan
├── id, userId, skemaId, amount
├── status: pending/approved/rejected/disbursed
└── reviewedBy, notes

Tiket Support
├── id, userId, subject, message
├── status: open/in-progress/resolved
├── assignedTo, resolvedAt
└── createdAt

Chat Message
├── id, senderId, receiverId, content
├── type: text/file, fileUrl (if file)
├── isRead, readAt
└── createdAt

Notifikasi
├── id, userId, type, title, message
├── isRead, link
└── createdAt

Admin User
├── id, name, email, role: superadmin/admin/viewer
├── status: active/inactive
└── lastLogin

Audit Log
├── id, adminId, action, target, detail
└── createdAt
```

---

## 11. Technical Considerations

### 11.1 File Upload Constraints
| Dokumen | Format | Max Size |
|---|---|---|
| Paspor, Ijazah, SKCK, Surat Sehat | PDF, JPG, PNG | 5MB |
| CV/Resume | PDF | 5MB |
| Foto formal | JPG, PNG | 2MB |
| Kontrak PDF | PDF | 10MB |
| Chat file sharing | PDF, JPG, PNG, DOC | 5MB |
| Thumbnail pelatihan | JPG, PNG, WebP | 2MB |

Validasi: client-side (tipe + ukuran) + server-side. Reject file yang tidak sesuai dengan error message yang jelas.

### 11.2 Mobile Responsiveness
Platform ini akan banyak diakses via mobile (peserta di LN pakai HP). Breakpoints:
- Mobile: < 640px (1 kolom, hamburger menu, bottom nav opsional)
- Tablet: 640px - 1024px (2 kolom grid)
- Desktop: > 1024px (3-4 kolom grid, full sidebar)

Prioritas mobile-first: Dashboard, Bantuan Darurat, Customer Care, Komunitas, Notifikasi.

### 11.3 Real-time (Socket.io)
Socket.io digunakan untuk:
- Chat customer care (client component, bukan server component)
- Notifikasi real-time (new notification push)
- Well-being alert ke admin

Connection management di provider level (`apps/kd/context/provider.tsx`). Auto-reconnect on disconnect. Graceful fallback ke polling jika WebSocket tidak tersedia.

### 11.4 Admin CRUD Pattern
Semua 22 modul admin mengikuti pattern yang sama:
```
hooks/[feature]/
├── type.d.ts      (TypeScript interfaces)
├── constant.ts    (mock data untuk development)
├── request.ts     (API functions)
├── hook.ts        (useQuery + useMutation hooks)
└── index.ts       (barrel export)

modules/[feature]/
├── module.tsx      (main module assembly)
├── components/
│   ├── [feature]-table.tsx    (list + filter + pagination)
│   ├── [feature]-form.tsx     (create/edit form)
│   └── [feature]-detail.tsx   (detail view)
└── detail/
    └── module.tsx  (detail page assembly)
```

Pertimbangkan shared table/form components untuk mengurangi duplikasi.
