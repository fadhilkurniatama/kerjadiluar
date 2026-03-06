# Lowongan Diluar Module

Module untuk menampilkan dan mengelola lowongan pekerjaan di luar negeri (Jepang & Korea).

## 📁 Struktur File

```
lowongan-diluar/
├── components/
│   ├── HeroSection.tsx          # Hero banner dengan background image
│   ├── FilterSection.tsx        # Filter dan sorting controls
│   ├── SkeletonCard.tsx         # Loading skeleton untuk card
│   ├── EmptyState.tsx           # Empty state dengan ilustrasi
│   ├── Pagination.tsx           # Pagination component
│   ├── LoadMoreButton.tsx       # Load more button (alternative)
│   └── index.tsx                # Card lowongan & exports
├── detail/
│   ├── index.tsx                # Detail page module
│   └── module.tsx               # Alternative detail module
├── apply/
│   └── module.tsx               # Apply form module
└── module.tsx                   # Main module dengan state management
```

## ✨ Fitur

### 1. Hero Section

- Background image dari landing page
- Total lowongan & lowongan aktif
- Search bar terintegrasi
- Responsive design

### 2. Filter & Sorting

- Filter by: Negara, Tipe Kontrak, Status
- Sort by: Terbaru, Gaji Tertinggi
- Reset filter button
- Result count display

### 3. Card Lowongan

- Design persona-style dengan vintage borders
- Informasi lengkap: judul, perusahaan, lokasi, gaji, kontrak
- Status badge (open/closed)
- Hover effects & animations
- Link ke detail page

### 4. Pagination

- 6 items per page
- Smart page number display dengan ellipsis
- Previous/Next buttons
- Auto scroll to top on page change
- Result count info

### 5. Loading State

- Skeleton cards dengan animasi pulse
- Smooth transition saat loading
- Matching design dengan card asli

### 6. Empty State

- Dua mode: No data & No results from filter
- Ilustrasi dengan icon
- Reset filter button (jika ada filter aktif)
- Helpful message untuk user

### 7. Detail Page

- Breadcrumb navigation
- Header dengan company logo & badges
- Info summary cards (Lokasi, Gaji, Kontrak)
- Deskripsi lengkap
- Tanggung jawab list
- Persyaratan dengan checklist
- Benefit & fasilitas
- CTA buttons (Lamar/Kembali)
- Disabled state untuk lowongan closed

## 🎨 Design System

### Colors

- Primary: `#C33149` (Red base)
- Secondary: `#FCF9F2` (Cream background)
- Gold: `text-gold-base` (Accent)
- Success: Green for open status
- Neutral: Gray scale for text

### Typography

- Headings: Bold, extrabold
- Body: Regular, medium
- Special: Georgia serif untuk vintage feel

### Spacing

- Container: `max-w-7xl mx-auto`
- Padding: `px-4 lg:px-[66px]`
- Gap: `gap-6`, `gap-8`

## 🔄 State Management

### States

```typescript
- search: string
- filterNegara: TNegara | 'Semua'
- filterKontrak: TKontrak | 'Semua'
- filterStatus: TStatus | 'Semua'
- sortBy: 'terbaru' | 'gaji'
- currentPage: number
- isLoading: boolean
```

### Computed Values

```typescript
- filteredData: ILowonganDiluar[]
- paginatedData: ILowonganDiluar[]
- totalPages: number
- hasActiveFilters: boolean
```

## 🚀 Usage

### Basic Import

```tsx
import { LowonganDiluarModule } from '@/modules/lowongan-diluar/module';

export default function Page() {
  return <LowonganDiluarModule />;
}
```

### Individual Components

```tsx
import { HeroSection, FilterSection, CardLowonganDiluar, SkeletonCard, EmptyState, Pagination } from '@/modules/lowongan-diluar/components';
```

## 📊 Data Structure

```typescript
interface ILowonganDiluar {
  id: string;
  judul: string;
  perusahaan: string;
  negara: 'Jepang' | 'Korea';
  kota: string;
  gaji_min: number;
  gaji_max: number;
  mata_uang: string;
  tipe_kontrak: 'Full-time' | 'Part-time' | 'Contract' | 'Internship';
  status: 'open' | 'closed';
  deskripsi: string;
  deskripsi_lengkap?: string;
  tanggung_jawab?: string[];
  kualifikasi?: string[];
  benefit?: string[];
  deadline: string;
  kategori: string;
}
```

## 🔗 Navigation Flow

```
List Page (/lowongan-diluar)
    ↓ Click card
Detail Page (/lowongan-diluar/detail/[id])
    ↓ Click "Lamar Sekarang"
Apply Page (/lowongan-diluar/apply/[id])
```

## ⚡ Performance

- Pagination: 6 items per page untuk optimal loading
- Memoized filtering & sorting dengan useMemo
- Lazy loading dengan skeleton
- Smooth transitions (500ms delay simulation)
- Auto scroll to top on page change

## 🎯 Future Improvements

- [ ] Infinite scroll sebagai alternative pagination
- [ ] Real API integration
- [ ] Bookmark/favorite feature
- [ ] Share lowongan feature
- [ ] Advanced filters (salary range, experience level)
- [ ] Sort by relevance
- [ ] Recently viewed lowongan
- [ ] Email alerts untuk lowongan baru

## 📝 Notes

- Dummy data: 9 lowongan (7 open, 2 closed)
- Default items per page: 6
- Default sort: Terbaru (by deadline)
- Auto reset to page 1 when filters change
- Smooth scroll to top on pagination
