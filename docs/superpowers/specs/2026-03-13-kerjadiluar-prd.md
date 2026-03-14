# Product Requirement Document (PRD)
# Kerjadiluar.id — Platform Penempatan Kerja Luar Negeri

> Versi: 1.0
> Tanggal: 13 Maret 2026
> Status: Draft

---

## 1. Executive Summary

### 1.1 Apa Itu Kerjadiluar.id

Kerjadiluar.id adalah platform digital end-to-end yang membantu tenaga kerja Indonesia mendapatkan pekerjaan di luar negeri secara legal, transparan, dan terjamin. Platform ini mengelola seluruh proses — dari pendaftaran, pelatihan, sertifikasi, rekrutmen, hingga penempatan dan pendampingan selama bekerja di luar negeri.

**Tagline:** *"Kami urus & jamin kamu pasti dapat kerja diluar, gaji ratusan juta, dalam 1-2 tahun"*

### 1.2 Misi

- Menyediakan jalur legal dan transparan bagi pekerja Indonesia ke luar negeri
- Memastikan setiap peserta siap secara bahasa, budaya, dan keterampilan
- Memberikan pendampingan penuh dari pendaftaran hingga kembali ke Indonesia
- Menjamin proses 100% legal, tanpa biaya tersembunyi, dengan garansi refund

### 1.3 Target Pengguna

| Segmen | Deskripsi |
|--------|-----------|
| Fresh Graduate | Lulusan D3/S1 yang ingin bekerja di Jepang/Korea |
| Skilled Worker | Pekerja berpengalaman yang ingin beralih ke karir internasional |
| Mahasiswa Tingkat Akhir | Persiapan sebelum lulus |
| Masyarakat Marginal | Transformasi hidup melalui kerja di luar negeri |

### 1.4 Negara Tujuan

| Fase | Negara |
|------|--------|
| Saat ini | Jepang, Korea Selatan |
| 2026+ (rencana) | ASEAN, Eropa, Timur Tengah |

---

## 2. Platform Overview

### 2.1 Arsitektur

```
Monorepo (Nx 16.6)
├── apps/
│   ├── kg/          → Frontend utama (user-facing) — kerjadiluar.id
│   └── kg-admin/    → Admin panel KampusGratis (legacy, tidak dipakai)
├── libs/
│   ├── components/  → Shared UI components (atomic design)
│   └── utils/       → Shared utilities
└── docs/            → Dokumentasi
```

### 2.2 Tech Stack

| Layer | Teknologi |
|-------|-----------|
| Framework | Next.js 14.2 (App Router) + TypeScript 5.1 |
| State Management | Recoil (77 atoms) + TanStack React Query 4.32 |
| Auth | NextAuth.js 4.23 (Google OAuth + Credentials) |
| Styling | Tailwind CSS 3.4 + NextUI 2.6 |
| Real-time | Socket.io-client |
| HTTP | Axios with token interceptors |
| Deploy | Docker + GitHub Actions CI/CD → AWS EC2 |
| Analytics | Google Analytics + GTM |

### 2.3 API Backend

- Base URL: `https://api.kampusgratis.id/api/`
- Auth: JWT Bearer Token (access_token + refresh_token)
- Session: 3 hari max age

### 2.4 Deployment

| Environment | Branch | Domain |
|-------------|--------|--------|
| Production | `production` | kerjadiluar.id |
| Staging/Testing | `testing` | - |
| Development | `development` | - |

---

## 3. User Journey & Pipeline

### 3.1 Pipeline Peserta (End-to-End Flow)

Setiap peserta melewati tahapan berikut secara berurutan. Admin memvalidasi setiap tahap sebelum peserta lanjut ke tahap berikutnya.

```
TAHAP 1: PENDAFTARAN & ADMINISTRASI
│
├─ [User] Buka landing page, lihat semua fitur & paket
├─ [User] Register akun (email/Google)
├─ [User] Pilih paket (Gratis / Mahasiswa / Skilled Worker / Perusahaan)
├─ [User] Isi data pribadi & keluarga
├─ [User] Upload dokumen (KTP, ijazah, SKCK, surat sehat, CV, foto)
├─ [Admin] Verifikasi data & dokumen
└─ [Admin] Update status → "Terverifikasi"
│
▼
TAHAP 2: PERSIAPAN & PELATIHAN
│
├─ [User] Ikuti program persiapan (foundation knowledge)
├─ [User] Ikuti pelatihan bahasa (Jepang/Korea)
├─ [User] Ikuti pelatihan budaya kerja
├─ [User] Ikuti pelatihan keterampilan teknis
├─ [Admin] Tracking progress peserta per modul
└─ [Admin] Update status → "Lulus Pelatihan"
│
▼
TAHAP 3: TES & SERTIFIKASI
│
├─ [User] Daftar tes bahasa (JLPT/NAT/SSW)
├─ [User] Ikuti tes keterampilan teknis
├─ [User] Ikuti tes keahlian
├─ [Admin] Set jadwal & passing score
├─ [Admin] Review hasil tes
└─ [Admin] Update status → "Tersertifikasi"
│
▼
TAHAP 4: REKRUTMEN & LOWONGAN
│
├─ [User] Lihat lowongan kerja luar negeri
├─ [User] Lihat perusahaan mitra & rekrutmen
├─ [User] Apply lowongan yang sesuai
├─ [Admin] Kelola lowongan dari perusahaan mitra
├─ [Admin] Shortlist pelamar
└─ [Admin] Update status → "Lolos Seleksi Berkas"
│
▼
TAHAP 5: WAWANCARA & PERSETUJUAN
│
├─ [User] Dapat jadwal wawancara (online/offline)
├─ [User] Konfirmasi kehadiran
├─ [User] Ikuti wawancara dengan perusahaan
├─ [Admin] Jadwalkan wawancara
├─ [Admin] Input hasil wawancara
└─ [Admin] Update status → "Lulus Wawancara"
│
▼
TAHAP 6: VISA & IZIN TINGGAL
│
├─ [User] Lihat jenis visa & dokumen yang diperlukan
├─ [User] Submit pengajuan visa
├─ [Admin] Koordinasi proses visa dengan kedutaan
├─ [Admin] Tracking status visa per peserta
├─ [Admin] Upload hasil visa
└─ [Admin] Update status → "Visa Approved"
│
▼
TAHAP 7: PEMBIAYAAN
│
├─ [User] Lihat skema pembiayaan (cicilan/beasiswa/sponsor)
├─ [User] Ajukan pembiayaan
├─ [Admin] Review & approve pengajuan
├─ [Admin] Tracking pembayaran/cicilan
└─ [Admin] Update status → "Pembiayaan OK"
│
▼
TAHAP 8: PERJALANAN & ASURANSI
│
├─ [User] Lihat paket perjalanan & rute
├─ [User] Booking tiket perjalanan
├─ [User] Pilih paket asuransi
├─ [Admin] Kelola paket & rute perjalanan
├─ [Admin] Approve booking
└─ [Admin] Update status → "Tiket & Asuransi OK"
│
▼
TAHAP 9: TEMPAT TINGGAL
│
├─ [User] Lihat opsi akomodasi (asrama/share house/apartemen)
├─ [User] Booking tempat tinggal
├─ [Admin] Kelola data akomodasi & ketersediaan
├─ [Admin] Assign & approve booking
└─ [Admin] Update status → "Akomodasi OK"
│
▼
TAHAP 10: PEMBEKALAN KERJA
│
├─ [User] Ikuti modul pembekalan (orientasi, etika kerja, K3, hak & kewajiban)
├─ [User] Isi checklist kesiapan keberangkatan
├─ [Admin] Verifikasi semua checklist terpenuhi
├─ [Admin] Final review: dokumen, visa, tiket, asuransi, tempat tinggal
└─ [Admin] Update status → "Siap Berangkat"
│
▼
TAHAP 11: PENUTUPAN KONTRAK
│
├─ [User] Review kontrak kerja
├─ [User] Tanda tangan kontrak
├─ [Admin] Upload dokumen kontrak
├─ [Admin] Tracking proses tanda tangan
└─ [Admin] Update status → "Kontrak Aktif"
│
▼
  ✈️  BERANGKAT KERJA DI LUAR NEGERI
│
▼
TAHAP 12: SUPPORT SELAMA DI LUAR NEGERI
│
├─ [User] Bantuan darurat 24/7 (medis, hukum, kecelakaan, kehilangan dokumen)
├─ [User] Komunitas sesama pekerja Indonesia
├─ [User] Floating CS (WhatsApp, telepon, AI chatbot)
├─ [Admin] Monitor permintaan bantuan
├─ [Admin] Moderasi komunitas
└─ [Admin] Kelola kontak darurat & panduan
```

### 3.2 Pipeline Funnel (Dashboard Admin)

```
Terdaftar           ████████████████████████████  150 orang
Terverifikasi       ██████████████████████████     120 orang
Lulus Pelatihan     ████████████████████           90 orang
Tersertifikasi      ██████████████████             80 orang
Lolos Seleksi       ██████████████                 55 orang
Lulus Wawancara     ████████████                   45 orang
Visa Approved       ██████████                     40 orang
Pembiayaan OK       █████████                      35 orang
Siap Berangkat      ███████                        28 orang
Kontrak Aktif       ██████                         25 orang
Sudah Berangkat     █████                          20 orang
```

---

## 4. Role & Access Control

### 4.1 Tiga Role Utama

| Role | Deskripsi | Akses |
|------|-----------|-------|
| **User (Peserta)** | Calon pekerja luar negeri | Frontend publik + fitur setelah login |
| **Admin** | Operator harian platform | Admin panel: kelola peserta, lowongan, visa, dll |
| **Superadmin** | Pemilik/manajemen platform | Semua akses admin + kelola admin, settings, laporan |

### 4.2 User (Peserta)

**Akses publik (tanpa login):**
- Landing page
- Semua fitur (browse)
- Pilihan paket
- Cara daftar
- Hubungi kami
- Kebijakan privasi & syarat ketentuan

**Akses setelah login:**
- Dashboard peserta (progress pipeline pribadi)
- Administrasi (data diri, dokumen, keluarga)
- Program persiapan & pelatihan
- Tes & sertifikasi
- Lowongan & rekrutmen (apply)
- Wawancara & persetujuan
- Visa & izin tinggal
- Pembiayaan (ajukan)
- Perjalanan & asuransi (booking)
- Pendampingan & tempat tinggal (booking)
- Pembekalan kerja
- Penutupan kontrak
- Bantuan darurat
- Komunitas
- Profil & settings

### 4.3 Admin

**Dashboard:**
- Overview statistik (total peserta, per tahap, per negara)
- Pipeline funnel view
- Notifikasi & alert (dokumen baru, pengajuan masuk, dll)
- Quick actions

**Modul operasional:**

| No | Modul | Kemampuan |
|----|-------|-----------|
| 1 | Kelola Peserta | CRUD peserta, verifikasi dokumen, update status pipeline |
| 2 | Kelola Lowongan | CRUD lowongan kerja, kelola pelamar, approve/reject |
| 3 | Kelola Rekrutmen | CRUD perusahaan mitra, posisi, status kerjasama |
| 4 | Kelola Pelatihan | CRUD program & jadwal, tracking progress peserta |
| 5 | Kelola Program Persiapan | CRUD program persiapan, kelola peserta per program |
| 6 | Kelola Tes & Sertifikasi | CRUD tes, set jadwal & passing score, review hasil |
| 7 | Kelola Wawancara | Jadwalkan, input hasil, kirim notifikasi |
| 8 | Kelola Visa | Tracking proses visa, upload hasil, update status |
| 9 | Kelola Pembiayaan | CRUD skema, review pengajuan, tracking pembayaran |
| 10 | Kelola Perjalanan & Asuransi | CRUD paket/rute/provider, approve booking |
| 11 | Kelola Tempat Tinggal | CRUD akomodasi, ketersediaan, assign peserta |
| 12 | Kelola Pembekalan Kerja | CRUD modul pembekalan, verifikasi checklist |
| 13 | Kelola Kontrak | Upload kontrak, tracking tanda tangan |
| 14 | Kelola Bantuan Darurat | CRUD kontak darurat, log permintaan bantuan |
| 15 | Kelola Komunitas | Moderasi grup & diskusi, manage member |
| 16 | Kelola Konten | Edit landing page, FAQ, panduan, solusi lengkap |
| 17 | Kelola Paket & Cara Daftar | Edit harga paket, langkah pendaftaran |
| 18 | Notifikasi & Broadcast | Kirim pengumuman ke peserta |

### 4.4 Superadmin

Semua akses Admin, ditambah:

| No | Modul | Kemampuan |
|----|-------|-----------|
| 1 | Manajemen Admin | CRUD akun admin, assign role, aktivasi/deaktivasi |
| 2 | Role & Permission | Konfigurasi hak akses per role, buat role custom |
| 3 | Konfigurasi Platform | WhatsApp number, email CS, maintenance mode, API keys |
| 4 | Laporan & Statistik | Export data peserta, laporan bulanan, laporan keuangan |
| 5 | Audit Log | Riwayat semua aksi admin (siapa, kapan, apa yang diubah) |
| 6 | Manajemen Negara Tujuan | Tambah/hapus negara tujuan, konfigurasi per negara |
| 7 | Backup & Maintenance | Mode maintenance, backup data, health check |
| 8 | Integrasi Pihak Ketiga | Konfigurasi payment gateway, SMS, email provider |

---

## 5. Modul User (Frontend)

### 5.1 Daftar 18 Fitur Utama + Status

| No | Fitur | Route | Status | Keterangan |
|----|-------|-------|--------|------------|
| 1 | Lowongan Diluar | `/lowongan-diluar` | Sudah ada | Hero, search, filter, cards, detail, apply, riwayat |
| 2 | Rekrutmen & Kerjasama | `/rekrutmen-kerjasama` | Sudah ada | Hero, filter, cards perusahaan mitra |
| 3 | Program Persiapan | `/program-persiapan` | Sudah ada | Hero, filter kategori/level, cards, detail, daftar, sukses |
| 4 | Pelatihan | `/pelatihan` | Sudah ada | Hero, search, filter, cards, detail, daftar, sukses |
| 5 | Tes & Sertifikasi | `/tes-sertifikasi` | Sudah ada (basic) | Hero, filter. Detail page belum ada |
| 6 | Wawancara & Persetujuan | `/wawancara-persetujuan` | Sudah ada | Hero, filter status, cards, detail, konfirmasi |
| 7 | Visa & Izin Tinggal | `/visa-izin-tinggal` | Sudah ada | Hero, filter negara, cards, detail, proses, sukses |
| 8 | Perjalanan & Asuransi | `/perjalanan-asuransi` | Sudah ada | Hero, cards perjalanan & asuransi, booking flow |
| 9 | Pendampingan & Tempat Tinggal | `/pendampingan-tempat-tinggal` | Sudah ada | Hero, multi filter, cards, detail |
| 10 | Pilihan Paket | `/pilihan-paket` | Sudah ada | Hero, pricing cards, CTA |
| 11 | Cara Daftar | `/cara-daftar` | Sudah ada | Hero, timeline stepper, CTA bottom |
| 12 | Pembiayaan | `/pembiayaan` | Sudah ada | Hero, skema cards, FAQ accordion, ajukan form |
| 13 | Bantuan Darurat | `/bantuan-darurat` | Sudah ada | Hero, emergency contacts, click-to-call |
| 14 | Solusi Lengkap | `/solusi-lengkap` | Sudah ada | Hero, solution cards |
| 15 | Administrasi (Overseas) | `/administrasi` | **Belum ada** | Form data pribadi, upload dokumen, info keluarga, riwayat |
| 16 | Pembekalan Kerja | `/pembekalan-kerja` | **Belum ada** | Modul pembekalan, checklist kesiapan, progress ring |
| 17 | Penutupan Kontrak | `/penutupan-kontrak` | **Belum ada** | Status kontrak, timeline, detail, download PDF |
| 18 | Manajemen Komunitas | `/manajemen-komunitas` | **Belum ada** | Grup cards, feed diskusi, posting, like, comment |

### 5.2 Fitur Halaman Semua Fitur (`/semua-fitur`)

Menampilkan 13 fitur dalam grid cards. Saat ini hanya 3 yang aktif (status: true):

| ID | Fitur | Slug/Route | Status Atom | Status Codebase |
|----|-------|------------|-------------|-----------------|
| 1 | Administrasi | `/administrasi` | false | Belum ada (overseas version) |
| 2 | Rekrutmen & Kerjasama | `/rekrutmen-kerjasama` | false | **Sudah ada** |
| 3 | Pelatihan | `/pelatihan` | **true** | **Sudah ada** |
| 4 | Tes & Sertifikasi | `/tes-sertifikasi` | false | **Sudah ada** (basic) |
| 5 | Wawancara & Persetujuan | `/wawancara-persetujuan` | false | **Sudah ada** |
| 6 | Visa & Izin Tinggal | `/visa-izin-tinggal` | false | **Sudah ada** |
| 7 | Perjalanan & Asuransi | `/perjalanan-asuransi` | false | **Sudah ada** |
| 8 | Pendampingan & Tempat Tinggal | `/pendampingan-tempat-tinggal` | false | **Sudah ada** |
| 9 | Pembekalan Kerja | `/pembekalan-kerja` | false | Belum ada |
| 10 | Pembiayaan | `/pembiayaan` | **true** | **Sudah ada** |
| 11 | Penutupan Kontrak | `/penutupan-kontrak` | false | Belum ada |
| 12 | Manajemen Komunitas | `/manajemen-komunitas` | false | Belum ada |
| 13 | Bantuan Darurat | `/bantuan-darurat` | false | **Sudah ada** |
| 14 | Program Persiapan | `/program-persiapan` | **true** | **Sudah ada** |

**Yang perlu diupdate:** 9 fitur yang sudah ada di codebase tapi masih `status: false` di atom harus diubah ke `true`.

### 5.3 Halaman Pendukung

| Halaman | Route | Status |
|---------|-------|--------|
| Landing Page | `/` | Sudah ada (13 section) |
| Login | `/auth/login` | Sudah ada |
| Register | `/auth/register` | Sudah ada |
| Forgot Password | `/auth/forgot` | Sudah ada |
| Profil | `/profile` | Sudah ada |
| Edit Profil | `/profile/edit-profile` | Sudah ada |
| Ubah Password | `/profile/ubah-password` | Sudah ada |
| Hubungi Kami | `/hubungi-kami` | Sudah ada |
| Kebijakan Privasi | `/kebijakan-privasi` | Sudah ada |
| Syarat & Ketentuan | `/syarat-ketentuan` | Sudah ada |

### 5.4 Komponen Global

| Komponen | Deskripsi | Status |
|----------|-----------|--------|
| Floating CS Button | Tombol melayang: AI Assistant + WhatsApp + Telepon | Sudah ada |
| AI Chatbot | Knowledge base integration untuk FAQ otomatis | Sudah ada |
| Mega Menu | Navigasi utama dengan dropdown per kategori fitur | Sudah ada |
| Footer | Alamat, link, kontak, media sosial | Sudah ada |
| Base Layout | Layout wrapper dengan header/footer | Sudah ada |

---

## 6. Modul Admin Panel (Belum ada — perlu dibangun)

### 6.1 Overview

Admin panel kerjadiluar.id belum ada. Yang ada saat ini (`kg-admin`) adalah admin panel KampusGratis (platform edukasi) yang tidak relevan dengan kerjadiluar.

Admin panel baru perlu dibangun dari nol dengan domain terpisah (misalnya `admin.kerjadiluar.id`).

### 6.2 Dashboard Admin

**Statistik utama:**
- Total peserta terdaftar
- Peserta baru hari ini / minggu ini / bulan ini
- Peserta per tahap pipeline (funnel view)
- Peserta per negara tujuan
- Lowongan aktif
- Wawancara dijadwalkan minggu ini
- Visa dalam proses
- Revenue bulan ini

**Widget:**
- Grafik pendaftaran per bulan (line chart)
- Pipeline funnel (bar chart)
- Distribusi negara tujuan (pie chart)
- Tabel peserta terbaru
- Alert & notifikasi (dokumen baru, pengajuan masuk)

### 6.3 Modul Admin — Detail Per Modul

#### 6.3.1 Kelola Peserta

**Tujuan:** Mengelola seluruh data peserta dan memantau progress pipeline masing-masing.

| Halaman | Fitur |
|---------|-------|
| List Peserta | Tabel dengan search, filter (status, negara, paket), sort, pagination |
| Detail Peserta | Profil lengkap, dokumen, timeline progress, riwayat perubahan |
| Verifikasi Dokumen | Review per dokumen (approve/reject + catatan), checklist kelengkapan |
| Update Status | Ubah tahap pipeline peserta, kirim notifikasi otomatis |
| Export | Export data peserta ke CSV/Excel |

#### 6.3.2 Kelola Lowongan Kerja

**Tujuan:** CRUD lowongan dari perusahaan mitra dan kelola proses lamaran.

| Halaman | Fitur |
|---------|-------|
| List Lowongan | Tabel CRUD, filter (negara, status, perusahaan) |
| Form Tambah/Edit | Judul, perusahaan, negara, gaji, tipe kontrak, requirements, deskripsi |
| Detail Lowongan | Info lengkap + daftar pelamar |
| Kelola Pelamar | List pelamar per lowongan, shortlist, approve/reject, schedule interview |

#### 6.3.3 Kelola Rekrutmen & Kerjasama

**Tujuan:** Mengelola data perusahaan mitra dan kerjasama.

| Halaman | Fitur |
|---------|-------|
| List Perusahaan | Tabel CRUD, filter (negara, industri, status) |
| Form Tambah/Edit | Nama, negara, industri, posisi tersedia, gaji, requirements, benefits |
| Detail Perusahaan | Info lengkap + lowongan aktif + riwayat kerjasama |

#### 6.3.4 Kelola Pelatihan

**Tujuan:** Mengelola program pelatihan dan tracking progress peserta.

| Halaman | Fitur |
|---------|-------|
| List Pelatihan | Tabel CRUD, filter (kategori, level, status) |
| Form Tambah/Edit | Nama, kategori, level, durasi, jadwal, kapasitas, instruktur, biaya |
| Detail Pelatihan | Info lengkap + peserta terdaftar + progress per peserta |
| Tracking Progress | Dashboard progress: peserta mana di modul mana, % completion |

#### 6.3.5 Kelola Program Persiapan

**Tujuan:** Mengelola program persiapan foundation.

| Halaman | Fitur |
|---------|-------|
| List Program | Tabel CRUD |
| Form Tambah/Edit | Nama, kategori, deskripsi, durasi, modul |
| Peserta per Program | Daftar & progress peserta |

#### 6.3.6 Kelola Tes & Sertifikasi

**Tujuan:** Mengelola jadwal tes, passing score, dan review hasil.

| Halaman | Fitur |
|---------|-------|
| List Tes | Tabel CRUD, filter (tipe, level, wajib/opsional) |
| Form Tambah/Edit | Nama, tipe, level, durasi, passing score, biaya, jadwal |
| Hasil Tes | List peserta + nilai, pass/fail, sertifikat |
| Jadwal Tes | Kalender jadwal tes + kapasitas |

#### 6.3.7 Kelola Wawancara

**Tujuan:** Menjadwalkan dan mencatat hasil wawancara.

| Halaman | Fitur |
|---------|-------|
| List Wawancara | Tabel, filter (status, tipe, tanggal) |
| Jadwalkan Wawancara | Form: peserta, perusahaan, tanggal, waktu, tipe (online/offline), lokasi/link |
| Input Hasil | Form: status (lulus/tidak/reschedule), catatan interviewer |
| Kalender | Calendar view semua jadwal wawancara |

#### 6.3.8 Kelola Visa & Izin Tinggal

**Tujuan:** Tracking proses visa per peserta.

| Halaman | Fitur |
|---------|-------|
| List Visa | Tabel per peserta, status (diproses/approved/rejected) |
| Detail Proses | Timeline proses visa, dokumen yang disubmit, catatan |
| Upload Hasil | Upload dokumen visa yang sudah jadi |
| Reminder | Auto-reminder untuk dokumen yang belum lengkap |

#### 6.3.9 Kelola Pembiayaan

**Tujuan:** Mengelola skema pembiayaan dan pengajuan dari peserta.

| Halaman | Fitur |
|---------|-------|
| List Skema | Tabel CRUD skema (cicilan/beasiswa/sponsor) |
| Pengajuan Masuk | List pengajuan peserta, review, approve/reject |
| Tracking Pembayaran | Status cicilan per peserta, reminder, riwayat |
| Laporan Keuangan | Summary pendapatan, outstanding, defaulted |

#### 6.3.10 Kelola Perjalanan & Asuransi

**Tujuan:** Mengelola paket perjalanan, rute, provider asuransi, dan booking.

| Halaman | Fitur |
|---------|-------|
| List Paket Perjalanan | CRUD rute, maskapai, estimasi harga |
| List Paket Asuransi | CRUD provider, coverage, premi |
| Booking Management | List booking masuk, approve/reject, status |

#### 6.3.11 Kelola Tempat Tinggal

**Tujuan:** Mengelola data akomodasi dan booking peserta.

| Halaman | Fitur |
|---------|-------|
| List Akomodasi | CRUD, filter (negara, kota, tipe, ketersediaan) |
| Form Tambah/Edit | Nama, tipe, lokasi, biaya, kapasitas, fasilitas |
| Booking Management | List booking, assign peserta, update ketersediaan |

#### 6.3.12 Kelola Pembekalan Kerja

**Tujuan:** Mengelola modul pembekalan dan checklist kesiapan.

| Halaman | Fitur |
|---------|-------|
| List Modul | CRUD modul pembekalan (orientasi, etika, K3, hak & kewajiban) |
| Checklist Kesiapan | Template checklist, verifikasi per peserta |
| Final Review | Dashboard: peserta mana yang sudah siap berangkat |

#### 6.3.13 Kelola Kontrak

**Tujuan:** Mengelola proses kontrak kerja.

| Halaman | Fitur |
|---------|-------|
| List Kontrak | Tabel per peserta, status (draft/review/signed/active/expired) |
| Upload Kontrak | Upload PDF kontrak per peserta |
| Tracking | Timeline proses tanda tangan |

#### 6.3.14 Kelola Bantuan Darurat

**Tujuan:** Mengelola kontak darurat dan log permintaan bantuan.

| Halaman | Fitur |
|---------|-------|
| Kontak Darurat | CRUD nomor & info kontak darurat per tipe |
| Log Bantuan | Riwayat permintaan bantuan dari peserta |
| SOS Dashboard | Realtime monitoring permintaan darurat |

#### 6.3.15 Kelola Komunitas

**Tujuan:** Moderasi komunitas pekerja.

| Halaman | Fitur |
|---------|-------|
| List Grup | CRUD grup komunitas |
| Moderasi | Review & hapus post, manage member, ban/unban |
| Statistik | Aktivitas per grup, member aktif |

#### 6.3.16 Kelola Konten

**Tujuan:** Mengelola konten yang tampil di frontend user.

| Halaman | Fitur |
|---------|-------|
| Landing Page | Edit hero text, statistik, testimonial |
| Solusi Lengkap | Edit konten solusi & langkah-langkah |
| FAQ | CRUD pertanyaan & jawaban |
| Panduan | CRUD artikel panduan |

#### 6.3.17 Kelola Paket & Cara Daftar

**Tujuan:** Mengelola pricing dan langkah pendaftaran.

| Halaman | Fitur |
|---------|-------|
| Paket Harga | Edit nama, harga, fitur, status popular |
| Cara Daftar | Edit langkah-langkah, icon, deskripsi |

#### 6.3.18 Notifikasi & Broadcast

**Tujuan:** Mengirim pengumuman ke peserta.

| Halaman | Fitur |
|---------|-------|
| Kirim Broadcast | Form: target (semua/per tahap/per negara), judul, isi |
| Riwayat | List broadcast yang sudah dikirim |
| Template | CRUD template notifikasi |

---

## 7. Modul Superadmin

### 7.1 Overview

Superadmin memiliki semua akses Admin (Section 6) ditambah modul-modul berikut yang **hanya bisa diakses oleh Superadmin**.

### 7.2 Manajemen Admin

| Halaman | Fitur |
|---------|-------|
| List Admin | Tabel semua admin, status aktif/nonaktif |
| Tambah Admin | Form: nama, email, role, permission |
| Edit Admin | Ubah data, role, permission |
| Aktivasi/Deaktivasi | Enable/disable akun admin |
| Activity Log per Admin | Riwayat aksi setiap admin |

### 7.3 Role & Permission

| Halaman | Fitur |
|---------|-------|
| List Role | Tabel role (Admin, Superadmin, + custom) |
| Permission Matrix | Checklist per modul: read, create, update, delete |
| Buat Role Custom | Misalnya: "Admin Visa" hanya bisa akses modul visa |

### 7.4 Konfigurasi Platform

| Setting | Deskripsi |
|---------|-----------|
| Informasi Umum | Nama platform, deskripsi, logo |
| Kontak | Nomor WhatsApp CS, email CS, alamat kantor |
| Maintenance Mode | Toggle on/off maintenance mode |
| API Keys | Konfigurasi external API (payment, SMS, email) |
| Negara Tujuan | Tambah/edit negara tujuan + konfigurasi per negara |
| Feature Toggle | Aktifkan/nonaktifkan fitur tertentu |

### 7.5 Laporan & Statistik

| Laporan | Deskripsi |
|---------|-----------|
| Laporan Peserta | Per bulan/tahun, per negara, per tahap, per paket |
| Laporan Keuangan | Revenue, cicilan, outstanding, refund |
| Laporan Penempatan | Berapa orang berhasil ditempatkan, di mana, perusahaan apa |
| Laporan Pelatihan | Completion rate, pass rate, rata-rata skor |
| Export | Export semua laporan ke PDF/Excel |

### 7.6 Audit Log

| Field | Deskripsi |
|-------|-----------|
| Timestamp | Kapan aksi terjadi |
| Admin | Siapa yang melakukan |
| Action | Apa yang dilakukan (create/update/delete) |
| Module | Di modul mana |
| Detail | Data sebelum & sesudah perubahan |
| IP Address | Dari mana aksesnya |

### 7.7 Backup & Maintenance

| Fitur | Deskripsi |
|-------|-----------|
| Database Backup | Trigger manual backup, jadwal auto backup |
| Health Check | Status server, database, API external |
| Error Log | Log error aplikasi |
| Maintenance Window | Jadwal maintenance dengan notif otomatis ke user |

---

## 8. Fitur Legacy KampusGratis

### 8.1 Tentang KampusGratis

Platform kerjadiluar.id dibangun di atas monorepo yang sama dengan KampusGratis — platform edukasi gratis. Beberapa modul KampusGratis masih ada di codebase tetapi **tidak relevan** dengan kerjadiluar.

### 8.2 Modul KampusGratis yang Masih Ada

| Modul | Route | Keterangan |
|-------|-------|------------|
| Studi Ku | `/studi-ku` | Sistem perkuliahan online |
| Rencana Studi | `/rencana-studi` | KRS / rencana kuliah |
| Konversi SKS | `/konversi` | Konversi kredit akademik |
| Bootcamp | `/bootcamp` | Program bootcamp |
| Nilai & Sertifikat | `/nilai-dan-sertifikat` | Nilai akademik |
| Penugasan | `/penugasan` | Tugas kuliah |
| Try Out | `/try-out` | Simulasi ujian |
| Tes Minat Bakat | `/tes-minat-bakat` | Tes psikologi |
| Tes Kepemimpinan | `/tes-kepemimpinan` | Tes leadership |
| Simulasi & Roleplay | `/simulasi-dan-roleplay` | Simulasi kerja |
| Panduan | `/panduan` | Buku panduan kampus |
| Pustaka Library | `/pustaka-library` | Perpustakaan digital |
| Sekilas Ilmu | `/sekilas-ilmu` | Artikel pengetahuan |
| Menjadi Pengajar | `/menjadi-pengajar` | Pendaftaran dosen |
| Mitra | `/mitra` | Partnership kampus |
| Acara Kampus | `/acara-kampus` | Event kampus |
| Donasi | `/donasi` | Halaman donasi |
| Penyaluran Kerja | `/penyaluran-kerja` | Job placement kampus |
| Ruang Diskusi | `/ruang-diskusi` | Forum diskusi |

### 8.3 Admin Panel KampusGratis (`kg-admin`)

Admin panel di `apps/kg-admin/` sepenuhnya milik KampusGratis:

| Modul Admin | Deskripsi |
|-------------|-----------|
| Dashboard | Statistik kampus |
| User (Mahasiswa, Dosen, Admin) | Manajemen user kampus |
| Pengajuan (Administrasi, KRS, Konversi) | Pengajuan akademik |
| Rencana Studi (Fakultas, Prodi, Matkul) | Kurikulum akademik |
| Nilai | Nilai akademik |
| Sekilas Ilmu | Manajemen artikel |

**Status:** Tidak dipakai untuk kerjadiluar. Tidak di-deploy. Tidak ada di CI/CD. Bisa dibiarkan dormant di monorepo atau dihapus jika tidak dibutuhkan lagi.

### 8.4 Rekomendasi untuk Modul Legacy

| Opsi | Tindakan | Risiko |
|------|----------|--------|
| **A. Biarkan** | Tidak disentuh, tetap dormant | Nol risiko. Tidak mengganggu build/deploy |
| **B. Hapus bertahap** | Hapus modul yang pasti tidak akan dipakai | Harus hati-hati, pastikan tidak ada dependency |
| **C. Pisahkan repo** | Pindahkan kg-admin ke repo terpisah | Effort besar, benefit kecil |

**Rekomendasi: Opsi A** — biarkan saja. Tidak ada dampak ke kerjadiluar.

---

## 9. Status Implementasi Keseluruhan

### 9.1 Frontend User (apps/kg)

| Kategori | Jumlah | Sudah Ada | Belum Ada |
|----------|--------|-----------|-----------|
| Fitur utama | 18 | 14 | 4 |
| Halaman pendukung | 10 | 10 | 0 |
| Komponen global | 5 | 5 | 0 |
| **Total** | **33** | **29** | **4** |

**Yang belum ada:**
1. Administrasi (versi overseas — form data diri, upload dokumen, info keluarga)
2. Pembekalan Kerja (modul pembekalan, checklist kesiapan)
3. Penutupan Kontrak (status kontrak, timeline, download)
4. Manajemen Komunitas (grup, feed diskusi, posting)

### 9.2 Admin Panel Kerjadiluar

| Kategori | Jumlah | Sudah Ada | Belum Ada |
|----------|--------|-----------|-----------|
| Dashboard | 1 | 0 | 1 |
| Modul operasional | 18 | 0 | 18 |
| **Total** | **19** | **0** | **19** |

### 9.3 Superadmin

| Kategori | Jumlah | Sudah Ada | Belum Ada |
|----------|--------|-----------|-----------|
| Modul superadmin | 6 | 0 | 6 |
| **Total** | **6** | **0** | **6** |

### 9.4 Infrastruktur & Auth

| Item | Status |
|------|--------|
| Role-Based Access Control (RBAC) | **Belum ada** — perlu dibangun |
| Middleware protected routes | Sudah ada (tapi belum role-based) |
| Login/Register | Sudah ada |
| Google OAuth | Sudah ada |
| Token refresh | Sudah ada (basic) |
| CI/CD pipeline | Sudah ada (SSH key perlu diperbaiki) |
| Docker deployment | Sudah ada |

---

## 10. Roadmap & Prioritas

### Phase 1: Fondasi (Prioritas Tinggi)

**Target:** Lengkapi fitur user yang belum ada + perbaiki yang sudah ada

| No | Task | Estimasi |
|----|------|----------|
| 1 | Update atom semuafitur — aktifkan 9 fitur yang sudah jadi | 1 hari |
| 2 | Buat modul Administrasi (overseas) — form data diri, upload dokumen, info keluarga | 1-2 minggu |
| 3 | Buat modul Pembekalan Kerja — modul cards, checklist kesiapan | 1 minggu |
| 4 | Buat modul Penutupan Kontrak — status, timeline, download | 1 minggu |
| 5 | Buat modul Manajemen Komunitas — grup, feed, posting | 1-2 minggu |
| 6 | Tambah detail page tes-sertifikasi/[id] | 2-3 hari |
| 7 | Fix CI/CD SSH key untuk auto-deploy ke AWS | 1 hari |

### Phase 2: Admin Panel (Prioritas Tinggi)

**Target:** Bangun admin panel kerjadiluar dari nol

| No | Task | Estimasi |
|----|------|----------|
| 1 | Setup admin app baru (atau refactor kg-admin) | 3-5 hari |
| 2 | Implementasi RBAC (role: user/admin/superadmin) | 1 minggu |
| 3 | Dashboard admin + pipeline funnel | 1 minggu |
| 4 | Kelola Peserta (CRUD, verifikasi, status) | 1-2 minggu |
| 5 | Kelola Lowongan & Rekrutmen | 1 minggu |
| 6 | Kelola Pelatihan & Program Persiapan | 1 minggu |
| 7 | Kelola Tes & Sertifikasi | 1 minggu |
| 8 | Kelola Wawancara | 1 minggu |
| 9 | Kelola Visa | 1 minggu |
| 10 | Kelola Pembiayaan | 1 minggu |
| 11 | Kelola Perjalanan, Asuransi, Tempat Tinggal | 1 minggu |
| 12 | Kelola Pembekalan, Kontrak, Bantuan Darurat | 1 minggu |
| 13 | Kelola Komunitas | 1 minggu |
| 14 | Kelola Konten, Paket, Notifikasi | 1 minggu |

### Phase 3: Superadmin & Polish (Prioritas Sedang)

**Target:** Fitur superadmin + optimasi

| No | Task | Estimasi |
|----|------|----------|
| 1 | Manajemen Admin + Role & Permission | 1-2 minggu |
| 2 | Konfigurasi Platform | 1 minggu |
| 3 | Laporan & Export | 1-2 minggu |
| 4 | Audit Log | 1 minggu |
| 5 | Cleanup modul legacy KampusGratis (opsional) | 1-2 minggu |
| 6 | Performance optimization | 1 minggu |
| 7 | Ekspansi negara tujuan | Ongoing |

---

## Appendix A: Struktur Folder (Current)

```
fe-kerjadiluar/
├── apps/
│   ├── kg/                          → Frontend utama
│   │   ├── app/                     → Next.js App Router (121 pages)
│   │   ├── components/              → Global components (26 groups)
│   │   ├── config/                  → API config, constants
│   │   ├── context/                 → Provider setup
│   │   ├── hooks/                   → Feature hooks (43 directories)
│   │   ├── modules/                 → Feature modules (50 directories)
│   │   ├── recoil/                  → State atoms
│   │   └── types/                   → TypeScript types
│   └── kg-admin/                    → Admin KampusGratis (legacy)
├── libs/
│   ├── components/                  → Shared UI (atomic design)
│   └── utils/                       → Shared utilities
├── docs/                            → Documentation
├── .github/workflows/               → CI/CD
├── Dockerfile.production             → Production Docker
├── docker-compose.prod.yml           → Production compose
└── package.json                      → Monorepo scripts
```

## Appendix B: Struktur Folder Admin Panel (Rencana)

```
apps/kg-admin/ (refactor) atau apps/kerjadiluar-admin/ (baru)
├── app/
│   ├── api/auth/                    → NextAuth setup (role-based)
│   ├── dashboard/                   → Dashboard + pipeline
│   ├── peserta/                     → Kelola peserta
│   ├── lowongan/                    → Kelola lowongan
│   ├── rekrutmen/                   → Kelola perusahaan mitra
│   ├── pelatihan/                   → Kelola pelatihan
│   ├── program-persiapan/           → Kelola program
│   ├── tes-sertifikasi/             → Kelola tes
│   ├── wawancara/                   → Kelola wawancara
│   ├── visa/                        → Kelola visa
│   ├── pembiayaan/                  → Kelola pembiayaan
│   ├── perjalanan-asuransi/         → Kelola perjalanan & asuransi
│   ├── tempat-tinggal/              → Kelola akomodasi
│   ├── pembekalan/                  → Kelola pembekalan
│   ├── kontrak/                     → Kelola kontrak
│   ├── bantuan-darurat/             → Kelola bantuan
│   ├── komunitas/                   → Kelola komunitas
│   ├── konten/                      → Kelola konten
│   ├── notifikasi/                  → Broadcast
│   ├── settings/                    → Konfigurasi (superadmin)
│   ├── admin-management/            → Kelola admin (superadmin)
│   ├── roles/                       → Role & permission (superadmin)
│   ├── laporan/                     → Laporan (superadmin)
│   └── audit-log/                   → Audit log (superadmin)
├── components/                      → Admin UI components
├── hooks/                           → Admin hooks
├── modules/                         → Admin modules
└── types/                           → Admin types
```
