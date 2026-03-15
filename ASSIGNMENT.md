# Assignment: Intern 4 — Tes & Sertifikasi + Wawancara

## Overview
Kamu bertanggung jawab membangun 2 modul admin di `apps/kd-admin`:
1. **Kelola Tes & Sertifikasi** — CRUD tes + hasil peserta + export CSV + sertifikat
2. **Kelola Wawancara** — Jadwalkan, list, update hasil, batalkan

Kedua modul ini berhubungan dengan **proses seleksi**.

## Referensi (Golden Example)
Pelajari modul **Peserta**:
- Data layer: `apps/kd-admin/hooks/peserta/`
- UI layer: `apps/kd-admin/modules/peserta/`
- Page layer: `apps/kd-admin/app/peserta/`

## Cara Kerja
1. `yarn kd-admin:serve` — dev server
2. Buat file sesuai daftar
3. `yarn kd-admin:build` — WAJIB setiap selesai 1 modul
4. Commit: `feat(tes-sertifikasi): deskripsi`
5. Push: `git push origin intern/4-tes-wawancara`

## Rules
- **JANGAN ubah file di luar folder yang di-assign**
- Mock data + `setTimeout(resolve, 500)` — Loading skeleton + error state
- `lucide-react` icons, Tailwind CSS, responsive mobile-first

---

## Modul 1: Kelola Tes & Sertifikasi

### Spec (design doc section 6.9)
- **CRUD:** Create/edit/delete tes (Bahasa, Teknis, Keahlian)
- **List:** Filter tipe, level, wajib/opsional, status + pagination
- **Hasil Peserta:** Tabel hasil per peserta (skor, lulus/tidak, tanggal) + export CSV
- **Kelola Sertifikat:** Generate & manage sertifikat digital
- **Form:** Nama, Tipe, Level, Durasi, Passing Score, Biaya, Gratis toggle, Jadwal, Wajib toggle, Deskripsi, Status

### File Yang Harus Dibuat

#### Data Layer: `apps/kd-admin/hooks/tes-sertifikasi/`

**1. `type.d.ts`**
```typescript
export type TTesType = 'bahasa' | 'teknis' | 'keahlian';
export type TTesLevel = 'N5' | 'N4' | 'N3' | 'N2' | 'N1' | 'TOPIK1' | 'TOPIK2' | 'TOPIK3' | 'TOPIK4' | 'TOPIK5' | 'TOPIK6' | 'basic' | 'intermediate' | 'advanced';

export type TTes = {
  id: string;
  name: string;
  type: TTesType;
  typeLabel: string;
  level: TTesLevel;
  duration: string;
  passingScore: number;
  price: number;
  isFree: boolean;
  schedule: string;
  isRequired: boolean;
  description: string;
  status: 'draft' | 'published' | 'archived';
  participantCount: number;
  passRate: number;
  createdAt: string;
};

export type TTesResult = {
  id: string;
  tesId: string;
  participantId: string;
  participantName: string;
  participantEmail: string;
  score: number;
  passed: boolean;
  takenAt: string;
  certificateUrl?: string;
};

export type TTesDetail = TTes & {
  results: TTesResult[];
};

export type TTesFilters = {
  search?: string;
  type?: TTesType;
  level?: TTesLevel;
  isRequired?: boolean;
  status?: 'draft' | 'published' | 'archived';
  page?: number;
  limit?: number;
};

export type TTesForm = {
  name: string;
  type: TTesType;
  level: TTesLevel;
  duration: string;
  passingScore: number;
  price: number;
  isFree: boolean;
  schedule: string;
  isRequired: boolean;
  description: string;
  status: 'draft' | 'published' | 'archived';
};
```

**2. `constant.ts`** — 8 tes (mix bahasa/teknis/keahlian, level) + 15 hasil peserta

**3. `request.ts`** — CRUD + getResults + exportCSV (mock: return blob/download trigger)
```typescript
export async function getTes(filters?: TTesFilters): Promise<PaginatedResponse<TTes>>
export async function getTesById(id: string): Promise<TTesDetail>
export async function createTes(data: TTesForm): Promise<TTes>
export async function updateTes(id: string, data: TTesForm): Promise<TTes>
export async function deleteTes(id: string): Promise<void>
export async function exportTesResults(tesId: string): Promise<void> // trigger CSV download
```

**4. `hook.ts`** — useTes, useTesDetail, useCreateTes, useUpdateTes, useDeleteTes, useExportResults
**5. `index.ts`**

#### UI Layer: `apps/kd-admin/modules/tes-sertifikasi/`

**6. `components/tes-filters.tsx`** — Search, Tipe, Level, Wajib/Opsional, Status
**7. `components/tes-table.tsx`** — Nama, Tipe (badge), Level, Passing Score, Peserta, Pass Rate (%), Wajib (badge), Status, Aksi
**8. `components/tes-form.tsx`** — Form create/edit. Wajib toggle + Gratis toggle
**9. `module.tsx`** — List page + tombol Tambah Tes

#### Detail: `apps/kd-admin/modules/tes-sertifikasi/detail/`
**10. `components/tes-info.tsx`** — Info tes lengkap + statistik (total peserta, pass rate, avg score)
**11. `components/tes-results.tsx`** — Tabel hasil: Peserta, Skor (progress bar, hijau lulus/merah gagal), Lulus (badge), Tanggal, Sertifikat (link download jika ada). Tombol "Export CSV" di atas tabel
**12. `module.tsx`** — Detail assembly

#### Pages: `apps/kd-admin/app/tes-sertifikasi/`
**13. `page.tsx`** + **14. `[id]/page.tsx`**

### Commit Sequence
```
feat(tes-sertifikasi): add type definitions and mock data
feat(tes-sertifikasi): add hooks and request layer
feat(tes-sertifikasi): add list page with filters
feat(tes-sertifikasi): add detail page with results and export
feat(tes-sertifikasi): add create/edit form
```

---

## Modul 2: Kelola Wawancara

### Spec (design doc section 6.10)
- **Jadwalkan:** Buat jadwal wawancara awal + wawancara perusahaan LN
- **List:** Filter status (scheduled/completed/cancelled), tipe (online/offline) + pagination
- **Update Hasil:** Set passed/failed + catatan
- **Batalkan:** Cancel dengan modal konfirmasi + alasan
- **Form:** Peserta (searchable), Perusahaan, Posisi, Tanggal, Jam, Tipe, Lokasi/Link, Interviewer, Catatan

### File Yang Harus Dibuat

#### Data Layer: `apps/kd-admin/hooks/wawancara/`

**1. `type.d.ts`**
```typescript
export type TWawancara = {
  id: string;
  participantId: string;
  participantName: string;
  company: string;
  position: string;
  date: string;
  time: string;
  type: 'online' | 'offline';
  location: string; // alamat fisik atau meeting link
  interviewer: string;
  status: 'scheduled' | 'completed' | 'cancelled';
  result?: 'passed' | 'failed' | 'pending';
  notes?: string;
  cancelReason?: string;
  createdAt: string;
};

export type TWawancaraFilters = {
  search?: string;
  status?: 'scheduled' | 'completed' | 'cancelled';
  type?: 'online' | 'offline';
  result?: 'passed' | 'failed' | 'pending';
  page?: number;
  limit?: number;
};

export type TWawancaraForm = {
  participantId: string;
  company: string;
  position: string;
  date: string;
  time: string;
  type: 'online' | 'offline';
  location: string;
  interviewer: string;
  notes?: string;
};
```

**2. `constant.ts`** — 12 wawancara (mix scheduled/completed/cancelled, online/offline, passed/failed)
**3. `request.ts`** — CRUD + updateResult + cancelInterview
```typescript
export async function getWawancara(filters?: TWawancaraFilters): Promise<PaginatedResponse<TWawancara>>
export async function getWawancaraById(id: string): Promise<TWawancara>
export async function createWawancara(data: TWawancaraForm): Promise<TWawancara>
export async function updateWawancaraResult(id: string, result: 'passed' | 'failed', notes: string): Promise<void>
export async function cancelWawancara(id: string, reason: string): Promise<void>
```

**4. `hook.ts`** — useWawancara, useWawancaraDetail, useCreateWawancara, useUpdateResult, useCancelWawancara
**5. `index.ts`**

#### UI Layer: `apps/kd-admin/modules/wawancara/`

**6. `components/wawancara-filters.tsx`** — Search, Status, Tipe, Hasil
**7. `components/wawancara-table.tsx`** — Peserta, Perusahaan, Posisi, Tanggal+Jam, Tipe (badge online/offline), Status (badge), Hasil (badge hijau/merah/kuning), Aksi
**8. `components/wawancara-form.tsx`** — Form jadwal baru. Peserta: searchable input. Tipe toggle online/offline → show lokasi/link field
**9. `components/wawancara-result-modal.tsx`** — Modal update hasil: radio passed/failed + textarea catatan
**10. `components/wawancara-cancel-modal.tsx`** — Modal cancel: textarea alasan + tombol konfirmasi
**11. `module.tsx`** — List page + tombol "Jadwalkan Wawancara"

#### Detail: `apps/kd-admin/modules/wawancara/detail/`
**12. `components/wawancara-info.tsx`** — Info lengkap wawancara
**13. `module.tsx`** — Detail + tombol Update Hasil / Batalkan

#### Pages: `apps/kd-admin/app/wawancara/`
**14. `page.tsx`** + **15. `[id]/page.tsx`**

### Commit Sequence
```
feat(wawancara): add type definitions and mock data
feat(wawancara): add hooks and request layer
feat(wawancara): add list page with filters
feat(wawancara): add form, result modal, cancel modal
feat(wawancara): add detail page
```

---

## Checklist Progress

### Tes & Sertifikasi
- [ ] hooks/tes-sertifikasi/ (type, constant, request, hook, index)
- [ ] modules/tes-sertifikasi/ (filters, table, form, module)
- [ ] modules/tes-sertifikasi/detail/ (info, results+export, module)
- [ ] app/tes-sertifikasi/page.tsx + [id]/page.tsx
- [ ] `yarn kd-admin:build` PASS

### Wawancara
- [ ] hooks/wawancara/ (type, constant, request, hook, index)
- [ ] modules/wawancara/ (filters, table, form, result-modal, cancel-modal, module)
- [ ] modules/wawancara/detail/ (info, module)
- [ ] app/wawancara/page.tsx + [id]/page.tsx
- [ ] `yarn kd-admin:build` PASS
