# Spec Desain: Redesign Admin Layout & Feature Shelling

## 1. Pendahuluan
Dokumen ini merinci rencana redesign untuk panel admin **Kerjadiluar**. Fokus utama adalah meningkatkan estetika visual, responsivitas, dan menyiapkan "shell" (kerangka halaman) untuk semua fitur agar dapat dilanjutkan pengembangannya oleh tim magang.

## 2. Tujuan
- **Redesign UI/UX**: Mengganti layout statis dengan desain modern, profesional, dan responsif.
- **Brand Alignment**: Menyelaraskan skema warna dengan identitas visual Kerjadiluar.
- **Developer Experience**: Menyediakan struktur halaman kosong yang konsisten untuk memudahkan anak magang mengisi konten fitur.

## 3. Arsitektur Layout Utama

### 3.1 Sidebar (Navigasi)
- **Visual**: Background Biru Profesional (#1E3A8A / Brand Blue Kerjadiluar), teks putih dengan opacity dinamis.
- **Fitur**: 
  - **Collapsible**: Bisa diciutkan (collapsed) menjadi icon saja pada desktop untuk memperluas area kerja.
  - **Responsive Drawer**: Otomatis tersembunyi di mobile dan muncul sebagai overlay.
  - **Kategorisasi**: Pengelompokan fitur yang jelas (Utama, Kelola Data, Proses, Keuangan, Sistem).
  - **Active State**: Indikator visual yang kuat pada rute yang sedang aktif.

### 3.2 Header (Navbar)
- **Visual**: White/Transparent dengan backdrop blur (glassmorphism).
- **Fitur**:
  - **Dynamic Breadcrumb**: Menampilkan jalur navigasi (Contoh: Admin > Kelola Data > Lowongan).
  - **User Profile**: Dropdown informasi user (Nama, Role, Logout).
  - **Notification Center**: Akses cepat ke notifikasi sistem.
  - **Mobile Menu Toggle**: Tombol hamburger untuk membuka sidebar di mobile.

### 3.3 Main Content Area
- **Visual**: Background abu-abu sangat muda (#F8FAFC) untuk kontras dengan komponen Card putih.
- **Layout**: Max-width container yang terjaga (max-7xl) dengan padding responsif.

## 4. Strategi Feature Shelling (Halaman Kosong)

### 4.1 Daftar Rute (Routes)
Semua item di `ALL_SIDEBAR_ITEMS` yang belum memiliki folder di `app/admin/` akan dibuatkan:
- Lowongan, Matching, Rekrutmen Mitra, Pelatihan, Program Persiapan, Tes & Sertifikasi, Pembekalan, Wawancara, Kontrak, Visa, Akomodasi, Perjalanan, Paket & Pembayaran, Pembiayaan, Komunitas, Bantuan Darurat, Customer Care, Repatriasi, Laporan, Pengaturan, Kelola Admin, Notifikasi, Audit Log.

### 4.2 Struktur File & Layout Wrapping
- Setiap rute baru harus dibungkus oleh `BaseLayout` (dari `@/modules/admin/base/BaseLayout`) untuk memastikan Sidebar dan Navbar muncul secara otomatis.
- Setiap rute akan memiliki `page.tsx` di `app/admin/[fitur]/`.
- Setiap `page.tsx` akan memanggil module di `modules/admin/[fitur]/module.tsx`.
- **PENTING**: Pindahkan pemanggilan `BaseLayout` ke `app/admin/layout.tsx` (jika memungkinkan) atau pastikan setiap `page.tsx` baru menggunakannya agar konsisten.

### 4.3 Komponen Placeholder (Untuk Anak Magang)
Setiap module baru di `modules/admin/[fitur]/module.tsx` akan berisi:
- **Header Section**: Menggunakan komponen `PageHeader` (akan dibuat) yang berisi Title dan Breadcrumb.
- **Empty State Card**: 
  - Visual: Icon dari `lucide-react` yang relevan dengan fitur tersebut.
  - Teks: "Halaman [Nama Fitur] Segera Hadir - Sedang dikembangkan oleh tim magang".
  - **Developer Info**: Box informasi yang mencantumkan daftar komponen UI yang direkomendasikan (seperti `Card`, `Button`, `Table`, `Input`) dari direktori `@/components/admin` atau `@/components/atoms`.

## 5. Teknologi & Library
- **Next.js 13+ (App Router)**
- **Tailwind CSS** untuk styling.
- **Lucide React** untuk icon yang konsisten.
- **Next-Auth** untuk manajemen sesi.

## 6. Kriteria Keberhasilan
- Sidebar dan Header berfungsi dengan baik di Desktop (Resizables/Collapsible) dan Mobile (Drawer).
- Seluruh 20+ fitur baru memiliki halaman "shell" yang bisa diakses via sidebar.
- Desain konsisten dengan skema warna Kerjadiluar.
