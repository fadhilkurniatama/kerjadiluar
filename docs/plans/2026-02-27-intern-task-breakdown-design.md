# Intern Task Breakdown: Fix Landing Page Navigation

**Date:** 2026-02-27
**Goal:** Membagi tugas untuk 5 anak magang pemula agar landing page bisa navigasi ke semua halaman yang sudah ada.

## Kondisi Saat Ini

Landing page (`/landing-page`) sudah memiliki UI lengkap tapi **navigasi tidak berfungsi**:

- **Footer**: 6 link semua mengarah ke `/` (tidak ke mana-mana)
- **Career section**: "Lihat selengkapnya" → `href="/"`
- **Benefit section**: "Gratis Konsultasi" → `href=""` (kosong)
- **Mega Menu**: Kode submenu di-comment seluruhnya
- **BaseLayout features menu**: Semua item `link: "/"`
- **Hub pages**: `/kepustakaan`, `/mitra`, `/program`, `/proses`, `/menjadi-pengajar` belum punya `page.tsx`

**Yang sudah berfungsi**: "Daftar Sekarang" → `/auth/register`, "Lihat Program" → `/semua-fitur`

## Pendekatan: Per Area UI

Setiap magang pegang 1 area visual. Tidak ada tabrakan file antar magang.

---

## Magang 1: Footer Links

**Branch:** `intern/footer-links`

**File yang diubah:**
- `apps/kg/components/footer/footer-layout/links/links.tsx`

**Detail tugas:**

| Link Text | Sekarang | Harus jadi |
|-----------|----------|------------|
| Lowongan Diluar | `/` | `/penyaluran-kerja` |
| Program Persiapan | `/` | `/program/kuliah` |
| Solusi Lengkap | `/` | `/semua-fitur` |
| Pilihan Paket | `/` | `/semua-fitur` |
| Cara Daftar | `/` | `/proses/proses-pendaftaran` |
| Beranda | `/` | `/beranda` |

**Acceptance Criteria:**
- Semua 6 link footer mengarah ke route yang benar
- Klik setiap link bisa navigasi ke halaman yang dituju
- Tidak ada perubahan visual/styling

**Skill yang dilatih:** Next.js Link component, routing

---

## Magang 2: Navbar & Mega Menu

**Branch:** `intern/mega-menu`

**File yang diubah:**
- `libs/components/molecules/src/navbar/section/top-nav/dropdown-menu/megamenu.tsx`

**Detail tugas:**
1. Uncomment kode submenu mega menu (lines 42-78 yang di-comment)
2. Pastikan submenu items mengarah ke route yang benar
3. Test dropdown behavior: hover tampil, click navigasi, click outside tutup
4. Pastikan responsive (desktop dropdown, mobile accordion/list)

**Acceptance Criteria:**
- Mega menu dropdown tampil saat hover/click
- Setiap submenu item navigasi ke halaman yang benar
- Menu tertutup saat klik di luar area menu
- Tampilan mobile berfungsi

**Skill yang dilatih:** Component props, event handling, UI debugging, responsive

---

## Magang 3: Landing Page CTA Buttons

**Branch:** `intern/landing-cta`

**Files yang diubah:**
- `apps/kg/modules/landing/benefit/section.tsx`
- `apps/kg/modules/landing/career/section.tsx`
- Review semua file di `apps/kg/modules/landing/*/section.tsx`

**Detail tugas:**

| Section | Button Text | Sekarang | Harus jadi |
|---------|-------------|----------|------------|
| Benefit | "Gratis Konsultasi Sekarang" | `href=""` | `/konsultasi-dan-layanan` |
| Career | "Lihat selengkapnya" | `href="/"` | `/penyaluran-kerja` |

Juga review section lain: hero, invitation, quota, testimony - pastikan semua CTA buttons punya href yang benar.

**Acceptance Criteria:**
- Semua CTA button di landing page bisa diklik dan navigasi ke halaman yang tepat
- Tidak ada `href=""` atau `href="/"` yang mengarah ke halaman salah
- Visual tetap sama

**Skill yang dilatih:** Module structure, Link component

---

## Magang 4: Hub Pages

**Branch:** `intern/hub-pages`

**Files yang dibuat (baru):**
- `apps/kg/app/kepustakaan/page.tsx`
- `apps/kg/app/mitra/page.tsx`
- `apps/kg/app/program/page.tsx`
- `apps/kg/app/proses/page.tsx`
- `apps/kg/app/menjadi-pengajar/page.tsx`

**Detail tugas:**
Buat landing page sederhana untuk setiap hub route yang menampilkan link ke sub-halaman.

Contoh structure per page:
```tsx
// apps/kg/app/program/page.tsx
import { Metadata } from 'next';
import Link from 'next/link';
import BaseLayout from '../../components/layouts/base/section';

export const metadata: Metadata = {
  title: 'Program',
};

export default function ProgramPage() {
  return (
    <BaseLayout>
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-2xl font-bold mb-6">Program</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Link href="/program/kuliah">Kuliah</Link>
          <Link href="/program/magang">Magang</Link>
          <Link href="/program/part-time">Part Time</Link>
          <Link href="/program/chedli">CHEDLI</Link>
        </div>
      </div>
    </BaseLayout>
  );
}
```

**Mapping sub-halaman:**

| Hub Page | Sub-halaman |
|----------|-------------|
| `/kepustakaan` | KG-Pedia, Podcast |
| `/mitra` | CSR, Donor & Hibah, Iklan & Sponsorship, Kerjasama Antar Lembaga |
| `/program` | Kuliah, Magang, Part-time, CHEDLI |
| `/proses` | Proses Pendaftaran, Kurikulum & Silabus, Komunitas, Magang, Penyaluran Kerja, Perbandingan Bootcamp |
| `/menjadi-pengajar` | Pendaftaran, Orientasi, Penentuan Topik, Pembuatan Materi, Standarisasi, Seleksi, Penjadwalan, Evaluasi |

**Acceptance Criteria:**
- Setiap hub route menampilkan halaman dengan daftar link ke sub-halaman
- Menggunakan BaseLayout untuk konsistensi
- Mengikuti pattern yang sama dengan page lain (export metadata, Tailwind styling)
- Semua link berfungsi

**Skill yang dilatih:** Membuat page baru di Next.js App Router, layout, Tailwind CSS

---

## Magang 5: BaseLayout Features Menu

**Branch:** `intern/features-menu`

**File yang diubah:**
- `apps/kg/components/layouts/base/section.tsx` (lines 257-516)

**Detail tugas:**
Update semua feature menu items dari `link: "/"` ke route yang sesuai.

**Mapping (sesuaikan dengan menu items yang ada di file):**
- Lihat nama menu item dan cocokkan dengan route yang tersedia
- Route yang tersedia: `/beranda`, `/studi-ku`, `/panduan`, `/acara-kampus`, `/penyaluran-kerja`, `/konsultasi-dan-layanan`, `/nilai-dan-sertifikat`, `/papan-skor`, `/kalender-saya`, `/ruang-diskusi`, `/sekilas-ilmu`, `/pustaka-library`, `/try-out`, `/tes-minat-bakat`, `/semua-fitur`, `/donasi`, dll

**Acceptance Criteria:**
- Semua menu item di sidebar/features menu punya link yang benar
- Navigasi dari menu ke halaman tujuan berfungsi
- Icon tetap sesuai dengan halaman tujuan

**Skill yang dilatih:** Component configuration, navigasi internal

---

## Aturan Umum

1. **Branch naming**: `intern/<nama-area>` (contoh: `intern/footer-links`)
2. **Sebelum mulai**: Baca file yang akan diubah, pahami structure-nya
3. **Testing**: Buka browser setiap selesai perubahan, test klik semua link
4. **Commit message**: Deskriptif, contoh: `fix(footer): update navigation links to correct routes`
5. **Tidak boleh**: Mengubah file di luar area tugas masing-masing
6. **Jika stuck**: Tanya mentor, jangan asal ubah file lain

## Dependencies

- Magang 4 (Hub Pages) harus selesai sebelum Magang 1 & 5 bisa link ke hub pages
- Magang 1, 2, 3, 5 bisa dikerjakan paralel
- Urutan prioritas: Magang 4 → Magang 3 → Magang 1 → Magang 2 → Magang 5
