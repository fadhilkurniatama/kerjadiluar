# Assignment: Intern 1 — Kelola Lowongan + Kelola Rekrutmen Mitra

## Overview
Kamu bertanggung jawab membangun 2 modul admin di `apps/kd-admin`:
1. **Kelola Lowongan** — CRUD lowongan kerja Jepang & Korea
2. **Kelola Rekrutmen Mitra** — CRUD perusahaan mitra rekrutmen

## Referensi (Golden Example)
Sebelum mulai, pelajari modul **Peserta** sebagai contoh pattern yang harus diikuti:
- Data layer: `apps/kd-admin/hooks/peserta/`
- UI layer: `apps/kd-admin/modules/peserta/`
- Page layer: `apps/kd-admin/app/peserta/`

## Cara Kerja
1. `yarn kd-admin:serve` — jalankan dev server
2. Buat file sesuai daftar di bawah
3. `yarn kd-admin:build` — WAJIB jalankan setiap selesai 1 modul untuk verify tidak ada error
4. Commit dengan format: `feat(lowongan): deskripsi singkat`
5. Push ke branch ini: `git push origin intern/1-lowongan-rekrutmen`

## Rules
- **JANGAN ubah file di luar folder yang di-assign** (jangan ubah sidebar, layout, atau file modul lain)
- Selalu mock data dulu, real API nanti
- Setiap mock request pakai `setTimeout(resolve, 500)` untuk simulasi loading
- Selalu ada loading skeleton (`animate-pulse`) dan error state
- Gunakan `lucide-react` untuk icons
- Gunakan Tailwind CSS, JANGAN inline styles
- Responsive: mobile-first (1 col mobile, 2 tablet, 3-4 desktop)
- JANGAN commit file `.next/` atau `dist/`

## Naming Convention
- Folder: kebab-case (`lowongan`, `rekrutmen`)
- Component files: kebab-case (`lowongan-table.tsx`)
- Types: PascalCase prefix T (`TLowongan`, `TRekrutmen`)
- Hooks: camelCase prefix use (`useLowongan`, `useRekrutmen`)
- Constants: UPPER_SNAKE_CASE (`MOCK_LOWONGAN`)
- Commit: `feat(lowongan): add type definitions`

---

## Modul 1: Kelola Lowongan

### Spec (dari design doc section 6.4)
- **CRUD:** Create/edit/delete lowongan kerja Jepang & Korea
- **List:** Tabel + filter (negara, tipe, status open/closed) + pagination
- **Detail:** Info lengkap + daftar pelamar per lowongan
- **Form:** Judul, Perusahaan, Negara, Tipe, Deskripsi, Requirements (dynamic list), Gaji, Deadline, Status

### File Yang Harus Dibuat

#### Data Layer: `apps/kd-admin/hooks/lowongan/`

**1. `type.d.ts`**
```typescript
export type TLowongan = {
  id: string;
  title: string;
  company: string;
  country: 'jp' | 'kr';
  type: 'full-time' | 'contract';
  status: 'open' | 'closed';
  salary: string;
  description: string;
  requirements: string[];
  deadline: string;
  postedAt: string;
  applicantCount: number;
};

export type TLowonganApplicant = {
  id: string;
  participantId: string;
  participantName: string;
  participantEmail: string;
  appliedAt: string;
  status: 'pending' | 'reviewed' | 'accepted' | 'rejected';
  matchScore?: number;
};

export type TLowonganDetail = TLowongan & {
  applicants: TLowonganApplicant[];
};

export type TLowonganFilters = {
  search?: string;
  country?: 'jp' | 'kr';
  type?: 'full-time' | 'contract';
  status?: 'open' | 'closed';
  page?: number;
  limit?: number;
};

export type TLowonganForm = {
  title: string;
  company: string;
  country: 'jp' | 'kr';
  type: 'full-time' | 'contract';
  description: string;
  requirements: string[];
  salary: string;
  deadline: string;
  status: 'open' | 'closed';
};
```

**2. `constant.ts`** — Mock data 10 lowongan dengan:
- Mix negara Jepang & Korea
- Mix tipe full-time & contract
- Mix status open & closed
- Nama perusahaan Jepang/Korea yang realistis
- Requirements yang relevan (bahasa, skill teknis)
- Gaji dalam format "¥250,000/bulan" atau "₩2,500,000/bulan"
- 3-5 applicants per lowongan

**3. `request.ts`** — Functions:
```typescript
export async function getLowongan(filters?: TLowonganFilters): Promise<PaginatedResponse<TLowongan>>
export async function getLowonganById(id: string): Promise<TLowonganDetail>
export async function createLowongan(data: TLowonganForm): Promise<TLowongan>
export async function updateLowongan(id: string, data: TLowonganForm): Promise<TLowongan>
export async function deleteLowongan(id: string): Promise<void>
```
Semua return mock data dengan `setTimeout 500ms`. Import `PaginatedResponse` dari `../../types/common`.

**4. `hook.ts`** — Hooks:
```typescript
export function useLowongan(filters?: TLowonganFilters) // useQuery
export function useLowonganDetail(id: string) // useQuery
export function useCreateLowongan() // useMutation + invalidate
export function useUpdateLowongan() // useMutation + invalidate
export function useDeleteLowongan() // useMutation + invalidate
```

**5. `index.ts`** — Barrel export semua

#### UI Layer: `apps/kd-admin/modules/lowongan/`

**6. `components/lowongan-filters.tsx`**
- Search input (placeholder: "Cari judul atau perusahaan...")
- Filter: Negara (Jepang/Korea), Tipe (Full-time/Contract), Status (Open/Closed)
- Tombol reset filters

**7. `components/lowongan-table.tsx`**
- Kolom: Judul, Perusahaan, Negara (flag+nama), Tipe (badge), Gaji, Deadline, Status (badge hijau open/merah closed), Pelamar (count), Aksi (Lihat/Edit/Hapus)
- Pagination: showing X-Y of Z, prev/next
- Klik Lihat → router.push ke `/lowongan/[id]`

**8. `components/lowongan-form.tsx`**
- Form create/edit dengan React Hook Form + Zod validation
- Fields: Judul (text), Perusahaan (text), Negara (select), Tipe (select), Deskripsi (textarea), Requirements (dynamic list — bisa tambah/hapus item), Gaji (text), Deadline (date), Status (select)
- Tombol Simpan + Batal
- Mode: create (kosong) dan edit (prefilled)

**9. `module.tsx`** — List page assembly:
- Heading "Kelola Lowongan" + tombol "Tambah Lowongan" (buka form)
- LowonganFilters
- LowonganTable
- Loading skeleton + error state
- Modal form untuk create/edit

#### Detail Page: `apps/kd-admin/modules/lowongan/detail/`

**10. `components/lowongan-info.tsx`**
- Card info lengkap: judul, perusahaan, negara, tipe, gaji, deadline, status
- Deskripsi lengkap
- Requirements list (bullet points)

**11. `components/lowongan-applicants.tsx`**
- Tabel pelamar: Nama, Email, Tanggal Lamar, Status (badge), Match Score (jika ada), Aksi
- Filter status applicant

**12. `module.tsx`** — Detail page assembly:
- Breadcrumb: Lowongan > [judul]
- LowonganInfo
- LowonganApplicants
- Tombol Edit + Hapus

#### Page Layer: `apps/kd-admin/app/lowongan/`

**13. `page.tsx`**
```typescript
import LowonganModule from '../../modules/lowongan/module';
import BaseLayout from '../../modules/base/BaseLayout';

export default function LowonganPage() {
  return (
    <BaseLayout>
      <LowonganModule />
    </BaseLayout>
  );
}
```

**14. `[id]/page.tsx`**
```typescript
import LowonganDetailModule from '../../../modules/lowongan/detail/module';
import BaseLayout from '../../../modules/base/BaseLayout';

export default function LowonganDetailPage({ params }: { params: { id: string } }) {
  return (
    <BaseLayout>
      <LowonganDetailModule id={params.id} />
    </BaseLayout>
  );
}
```

### Commit Sequence
```
feat(lowongan): add type definitions and mock data
feat(lowongan): add hooks and request layer
feat(lowongan): add list page with filters and pagination
feat(lowongan): add detail page with applicant list
feat(lowongan): add create/edit form
```

---

## Modul 2: Kelola Rekrutmen Mitra

### Spec (dari design doc section 6.6)
- **CRUD:** Create/edit/delete data perusahaan mitra
- **List:** Tabel + filter (negara, industri, status active/closed) + pagination
- **Detail:** Info perusahaan + posisi tersedia + peserta yang di-assign
- **Form:** Nama, Negara, Industri, Posisi, Gaji, Durasi Kontrak, Requirements (dynamic), Benefits (dynamic), Status

### File Yang Harus Dibuat

#### Data Layer: `apps/kd-admin/hooks/rekrutmen/`

**1. `type.d.ts`**
```typescript
export type TRekrutmen = {
  id: string;
  name: string;
  country: 'jp' | 'kr';
  industry: string;
  positions: TRekrutmenPosition[];
  status: 'active' | 'closed';
  contactPerson: string;
  contactEmail: string;
  createdAt: string;
};

export type TRekrutmenPosition = {
  id: string;
  title: string;
  salary: string;
  contractDuration: string;
  requirements: string[];
  benefits: string[];
  availableSlots: number;
  filledSlots: number;
};

export type TRekrutmenDetail = TRekrutmen & {
  assignedParticipants: {
    id: string;
    name: string;
    email: string;
    position: string;
    status: 'assigned' | 'interviewing' | 'accepted' | 'rejected';
  }[];
};

export type TRekrutmenFilters = {
  search?: string;
  country?: 'jp' | 'kr';
  industry?: string;
  status?: 'active' | 'closed';
  page?: number;
  limit?: number;
};

export type TRekrutmenForm = {
  name: string;
  country: 'jp' | 'kr';
  industry: string;
  contactPerson: string;
  contactEmail: string;
  positions: Omit<TRekrutmenPosition, 'id' | 'filledSlots'>[];
  status: 'active' | 'closed';
};
```

**2. `constant.ts`** — Mock data 8 perusahaan mitra dengan:
- Mix Jepang & Korea
- Industri: Manufacturing, IT, Healthcare, Hospitality, Construction, Agriculture
- 2-4 posisi per perusahaan
- Requirements dan benefits yang realistis

**3. `request.ts`** — Functions:
```typescript
export async function getRekrutmen(filters?: TRekrutmenFilters): Promise<PaginatedResponse<TRekrutmen>>
export async function getRekrutmenById(id: string): Promise<TRekrutmenDetail>
export async function createRekrutmen(data: TRekrutmenForm): Promise<TRekrutmen>
export async function updateRekrutmen(id: string, data: TRekrutmenForm): Promise<TRekrutmen>
export async function deleteRekrutmen(id: string): Promise<void>
```

**4. `hook.ts`** — Hooks: `useRekrutmen`, `useRekrutmenDetail`, `useCreateRekrutmen`, `useUpdateRekrutmen`, `useDeleteRekrutmen`

**5. `index.ts`** — Barrel export

#### UI Layer: `apps/kd-admin/modules/rekrutmen/`

**6. `components/rekrutmen-filters.tsx`**
- Search, filter: Negara, Industri, Status
- Reset

**7. `components/rekrutmen-table.tsx`**
- Kolom: Nama Perusahaan, Negara, Industri, Jumlah Posisi, Status, Aksi
- Pagination

**8. `components/rekrutmen-form.tsx`**
- Form dengan dynamic positions list (tambah/hapus posisi)
- Per posisi: Judul, Gaji, Durasi, Requirements (dynamic), Benefits (dynamic), Available Slots

**9. `module.tsx`** — List page assembly

#### Detail: `apps/kd-admin/modules/rekrutmen/detail/`

**10. `components/rekrutmen-info.tsx`** — Info perusahaan
**11. `components/rekrutmen-positions.tsx`** — Card grid posisi tersedia
**12. `components/rekrutmen-participants.tsx`** — Tabel peserta yang di-assign
**13. `module.tsx`** — Detail assembly

#### Pages: `apps/kd-admin/app/rekrutmen/`
**14. `page.tsx`** + **15. `[id]/page.tsx`**

### Commit Sequence
```
feat(rekrutmen): add type definitions and mock data
feat(rekrutmen): add hooks and request layer
feat(rekrutmen): add list page with filters and pagination
feat(rekrutmen): add detail page with positions and participants
feat(rekrutmen): add create/edit form
```

---

## Checklist Progress

### Lowongan
- [ ] type.d.ts
- [ ] constant.ts (mock data)
- [ ] request.ts
- [ ] hook.ts + index.ts
- [ ] lowongan-filters.tsx
- [ ] lowongan-table.tsx
- [ ] lowongan-form.tsx
- [ ] module.tsx (list)
- [ ] detail/components/lowongan-info.tsx
- [ ] detail/components/lowongan-applicants.tsx
- [ ] detail/module.tsx
- [ ] app/lowongan/page.tsx + [id]/page.tsx
- [ ] `yarn kd-admin:build` PASS

### Rekrutmen
- [ ] type.d.ts
- [ ] constant.ts (mock data)
- [ ] request.ts
- [ ] hook.ts + index.ts
- [ ] rekrutmen-filters.tsx
- [ ] rekrutmen-table.tsx
- [ ] rekrutmen-form.tsx
- [ ] module.tsx (list)
- [ ] detail/components (info, positions, participants)
- [ ] detail/module.tsx
- [ ] app/rekrutmen/page.tsx + [id]/page.tsx
- [ ] `yarn kd-admin:build` PASS
