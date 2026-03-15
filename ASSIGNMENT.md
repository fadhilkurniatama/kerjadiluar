# Assignment: Intern 3 — Pelatihan + Program Persiapan + Pembekalan

## Overview
Kamu bertanggung jawab membangun 3 modul admin di `apps/kd-admin`:
1. **Kelola Pelatihan** — CRUD pelatihan + progress peserta
2. **Kelola Program Persiapan** — CRUD program upgrade diri
3. **Kelola Pembekalan** — CRUD pembekalan + modul dinamis + progress peserta

Semua modul ini berhubungan dengan **training/pembelajaran**.

## Referensi (Golden Example)
Pelajari modul **Peserta** sebagai contoh pattern:
- Data layer: `apps/kd-admin/hooks/peserta/`
- UI layer: `apps/kd-admin/modules/peserta/`
- Page layer: `apps/kd-admin/app/peserta/`

## Cara Kerja
1. `yarn kd-admin:serve` — dev server
2. Buat file sesuai daftar di bawah
3. `yarn kd-admin:build` — WAJIB setiap selesai 1 modul
4. Commit: `feat(pelatihan): deskripsi`
5. Push: `git push origin intern/3-pelatihan-program-pembekalan`

## Rules
- **JANGAN ubah file di luar folder yang di-assign**
- Mock data dulu, real API nanti. `setTimeout(resolve, 500)` untuk simulasi loading
- Loading skeleton (`animate-pulse`) dan error state wajib
- `lucide-react` icons, Tailwind CSS, responsive mobile-first
- JANGAN commit `.next/` atau `dist/`

## Naming Convention
- Folder: kebab-case — Component: kebab-case — Types: PascalCase prefix T — Hooks: camelCase prefix use — Constants: UPPER_SNAKE_CASE

---

## Modul 1: Kelola Pelatihan

### Spec (design doc section 6.7)
- **CRUD:** Create/edit/delete pelatihan
- **Kategori:** Bahasa Jepang, Bahasa Korea, Budaya Kerja, Pembuatan CV & Resume, Interview, Portofolio
- **List:** Filter kategori, status (draft/published/archived), gratis/berbayar + pagination
- **Progress Peserta:** Tabel progress per peserta per pelatihan
- **Form:** Nama, Kategori, Deskripsi, Instruktur, Durasi, Jadwal, Kapasitas, Harga, Gratis toggle, Thumbnail, Status

### File Yang Harus Dibuat

#### Data Layer: `apps/kd-admin/hooks/pelatihan/`

**1. `type.d.ts`**
```typescript
export type TPelatihanCategory = 'bahasa-jepang' | 'bahasa-korea' | 'budaya-kerja' | 'cv-resume' | 'interview' | 'portofolio';

export type TPelatihan = {
  id: string;
  name: string;
  category: TPelatihanCategory;
  categoryLabel: string;
  instructor: string;
  duration: string;
  schedule: string;
  capacity: number;
  enrolled: number;
  price: number;
  isFree: boolean;
  thumbnail: string;
  description: string;
  status: 'draft' | 'published' | 'archived';
  createdAt: string;
};

export type TPelatihanProgress = {
  id: string;
  participantId: string;
  participantName: string;
  participantEmail: string;
  progress: number; // 0-100
  completedModules: number;
  totalModules: number;
  startedAt: string;
  completedAt?: string;
  status: 'in-progress' | 'completed' | 'dropped';
};

export type TPelatihanDetail = TPelatihan & {
  participants: TPelatihanProgress[];
};

export type TPelatihanFilters = {
  search?: string;
  category?: TPelatihanCategory;
  status?: 'draft' | 'published' | 'archived';
  isFree?: boolean;
  page?: number;
  limit?: number;
};

export type TPelatihanForm = {
  name: string;
  category: TPelatihanCategory;
  description: string;
  instructor: string;
  duration: string;
  schedule: string;
  capacity: number;
  price: number;
  isFree: boolean;
  thumbnail: string;
  status: 'draft' | 'published' | 'archived';
};
```

**2. `constant.ts`** — 10 pelatihan (mix kategori, status, gratis/berbayar) + 5 progress peserta per pelatihan

**3. `request.ts`** — CRUD + getProgress
**4. `hook.ts`** — usePelatihan, usePelatihanDetail, useCreatePelatihan, useUpdatePelatihan, useDeletePelatihan
**5. `index.ts`**

#### UI Layer: `apps/kd-admin/modules/pelatihan/`

**6. `components/pelatihan-filters.tsx`** — Search, Kategori (6 pilihan), Status, Gratis/Berbayar toggle
**7. `components/pelatihan-table.tsx`** — Nama, Kategori (badge), Instruktur, Kapasitas (enrolled/total), Harga, Status (badge), Aksi
**8. `components/pelatihan-form.tsx`** — Form create/edit. Gratis toggle harus auto-set harga ke 0
**9. `module.tsx`** — List page

#### Detail: `apps/kd-admin/modules/pelatihan/detail/`
**10. `components/pelatihan-info.tsx`** — Info lengkap pelatihan
**11. `components/pelatihan-progress.tsx`** — Tabel progress peserta: Nama, Progress (progress bar), Modul Selesai, Status, Tanggal Mulai
**12. `module.tsx`** — Detail assembly

#### Pages: `apps/kd-admin/app/pelatihan/`
**13. `page.tsx`** + **14. `[id]/page.tsx`**

### Commit Sequence
```
feat(pelatihan): add type definitions and mock data
feat(pelatihan): add hooks and request layer
feat(pelatihan): add list page with filters
feat(pelatihan): add detail page with progress tracking
feat(pelatihan): add create/edit form
```

---

## Modul 2: Kelola Program Persiapan

### Spec (design doc section 6.8)
- **CRUD:** Create/edit/delete program upgrade diri
- **List:** Filter kategori, level, status + pagination
- **Form:** Nama, Kategori, Level, Deskripsi, Durasi, Total Modul, Thumbnail, Harga, Gratis toggle, Status

### File Yang Harus Dibuat

#### Data Layer: `apps/kd-admin/hooks/program-persiapan/`

**1. `type.d.ts`**
```typescript
export type TProgramPersiapan = {
  id: string;
  name: string;
  category: 'bahasa' | 'teknis' | 'softskill';
  categoryLabel: string;
  level: 'beginner' | 'intermediate' | 'advanced';
  description: string;
  duration: string;
  totalModules: number;
  thumbnail: string;
  price: number;
  isFree: boolean;
  status: 'draft' | 'published' | 'archived';
  createdAt: string;
};

export type TProgramFilters = {
  search?: string;
  category?: 'bahasa' | 'teknis' | 'softskill';
  level?: 'beginner' | 'intermediate' | 'advanced';
  status?: 'draft' | 'published' | 'archived';
  isFree?: boolean;
  page?: number;
  limit?: number;
};

export type TProgramForm = {
  name: string;
  category: 'bahasa' | 'teknis' | 'softskill';
  level: 'beginner' | 'intermediate' | 'advanced';
  description: string;
  duration: string;
  totalModules: number;
  thumbnail: string;
  price: number;
  isFree: boolean;
  status: 'draft' | 'published' | 'archived';
};
```

**2. `constant.ts`** — 8 program (mix kategori, level)
**3-5. `request.ts`, `hook.ts`, `index.ts`** — Standard CRUD

#### UI Layer: `apps/kd-admin/modules/program-persiapan/`
**6. `components/program-filters.tsx`** — Search, Kategori, Level, Status, Gratis
**7. `components/program-table.tsx`** — Nama, Kategori, Level (badge), Modul, Harga, Status, Aksi
**8. `components/program-form.tsx`** — Form create/edit
**9. `module.tsx`** — List page

#### Pages: `apps/kd-admin/app/program-persiapan/`
**10. `page.tsx`**

### Commit Sequence
```
feat(program-persiapan): add type definitions and mock data
feat(program-persiapan): add hooks and request layer
feat(program-persiapan): add list page with filters and form
```

---

## Modul 3: Kelola Pembekalan

### Spec (design doc section 6.15)
- **CRUD:** Create/edit/delete program pembekalan + modul (dynamic list, drag reorder)
- **Modul:** Orientasi Perusahaan, Etika Kerja, K3 Safety, Hak & Kewajiban Pekerja
- **Progress Peserta:** Tabel progress per peserta (progress bar, modul selesai, status)
- **Form:** Judul, Deskripsi, Status + dynamic modul list (judul, deskripsi, durasi per modul)

### File Yang Harus Dibuat

#### Data Layer: `apps/kd-admin/hooks/pembekalan/`

**1. `type.d.ts`**
```typescript
export type TPembekalanModule = {
  id: string;
  title: string;
  description: string;
  duration: string;
  order: number;
};

export type TPembekalan = {
  id: string;
  title: string;
  description: string;
  modules: TPembekalanModule[];
  status: 'draft' | 'published' | 'archived';
  createdAt: string;
};

export type TPembekalanProgress = {
  id: string;
  participantId: string;
  participantName: string;
  completedModules: number;
  totalModules: number;
  progress: number;
  status: 'in-progress' | 'completed' | 'not-started';
  startedAt?: string;
  completedAt?: string;
};

export type TPembekalanDetail = TPembekalan & {
  participants: TPembekalanProgress[];
};

export type TPembekalanForm = {
  title: string;
  description: string;
  modules: Omit<TPembekalanModule, 'id'>[];
  status: 'draft' | 'published' | 'archived';
};
```

**2. `constant.ts`** — 3 pembekalan (Pembekalan Jepang, Pembekalan Korea, Pembekalan Umum) + 4 modul per pembekalan + 10 progress peserta

**3-5. `request.ts`, `hook.ts`, `index.ts`** — CRUD + getProgress

#### UI Layer: `apps/kd-admin/modules/pembekalan/`

**6. `components/pembekalan-table.tsx`** — Judul, Jumlah Modul, Status, Aksi
**7. `components/pembekalan-form.tsx`** — Form dengan dynamic modul list (tambah/hapus/reorder modul). Per modul: judul, deskripsi, durasi
**8. `module.tsx`** — List page

#### Detail: `apps/kd-admin/modules/pembekalan/detail/`
**9. `components/pembekalan-info.tsx`** — Info + list modul (accordion)
**10. `components/pembekalan-progress.tsx`** — Tabel progress peserta
**11. `module.tsx`** — Detail assembly

#### Pages: `apps/kd-admin/app/pembekalan/`
**12. `page.tsx`** + **13. `[id]/page.tsx`**

### Commit Sequence
```
feat(pembekalan): add type definitions and mock data
feat(pembekalan): add hooks and request layer
feat(pembekalan): add list page and form with dynamic modules
feat(pembekalan): add detail page with progress tracking
```

---

## Checklist Progress

### Pelatihan
- [ ] hooks/pelatihan/ (type, constant, request, hook, index)
- [ ] modules/pelatihan/ (filters, table, form, module)
- [ ] modules/pelatihan/detail/ (info, progress, module)
- [ ] app/pelatihan/page.tsx + [id]/page.tsx
- [ ] `yarn kd-admin:build` PASS

### Program Persiapan
- [ ] hooks/program-persiapan/ (type, constant, request, hook, index)
- [ ] modules/program-persiapan/ (filters, table, form, module)
- [ ] app/program-persiapan/page.tsx
- [ ] `yarn kd-admin:build` PASS

### Pembekalan
- [ ] hooks/pembekalan/ (type, constant, request, hook, index)
- [ ] modules/pembekalan/ (table, form, module)
- [ ] modules/pembekalan/detail/ (info, progress, module)
- [ ] app/pembekalan/page.tsx + [id]/page.tsx
- [ ] `yarn kd-admin:build` PASS
