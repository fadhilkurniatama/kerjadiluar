# Phase 2: Admin Dashboard + Kelola Peserta — Implementation Plan

> **For agentic workers:** REQUIRED: Use superpowers:subagent-driven-development (if subagents available) or superpowers:executing-plans to implement this plan. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build the admin dashboard with stat cards, pipeline funnel, recent participants, and alert panel. Build full Kelola Peserta module with list, detail, pipeline management, and document verification.

**Architecture:** Follow admin CRUD pattern from Phase 1. hooks/[feature]/ for data layer, modules/[feature]/ for UI. Mock data first, real API later.

**Tech Stack:** Next.js 14, TypeScript, TanStack React Query 4, Tailwind CSS + NextUI, Lucide React, React Hook Form + Zod

**Spec:** `docs/superpowers/specs/2026-03-14-kerjadiluar-redefine-design.md` (Sections 6.2, 6.3)

**Depends on:** Phase 1 completed (shared types, sidebar, RBAC)

---

## File Structure

```
apps/kd-admin/
├── hooks/
│   ├── dashboard/
│   │   ├── type.d.ts
│   │   ├── constant.ts
│   │   ├── request.ts
│   │   ├── hook.ts
│   │   └── index.ts
│   └── peserta/
│       ├── type.d.ts
│       ├── constant.ts
│       ├── request.ts
│       ├── hook.ts
│       └── index.ts
├── modules/
│   ├── dashboard/
│   │   ├── module.tsx
│   │   └── components/
│   │       ├── stat-card.tsx
│   │       ├── pipeline-funnel.tsx
│   │       ├── recent-participants.tsx
│   │       └── alert-panel.tsx
│   └── peserta/
│       ├── module.tsx
│       ├── components/
│       │   ├── participant-table.tsx
│       │   ├── participant-filters.tsx
│       │   └── status-updater.tsx
│       └── detail/
│           ├── module.tsx
│           └── components/
│               ├── participant-header.tsx
│               ├── document-review.tsx
│               └── progress-timeline.tsx
└── app/
    ├── dashboard/page.tsx          (already exists, update)
    └── peserta/
        ├── page.tsx
        └── [id]/page.tsx
```

---

## Chunk 1: Dashboard Data Layer

### Task 1: Dashboard Types

**Files:**
- Create: `apps/kd-admin/hooks/dashboard/type.d.ts`

- [ ] **Step 1: Create dashboard type definitions**

```typescript
import { PipelineStep } from '../../types/pipeline';
import { Country } from '../../types/common';

export type TStatCard = {
  id: string;
  label: string;
  value: number;
  change: number; // percentage
  icon: string;
};

export type TPipelineStage = {
  step: PipelineStep;
  label: string;
  count: number;
  color: string;
};

export type TRecentParticipant = {
  id: string;
  name: string;
  email: string;
  stage: PipelineStep;
  stageLabel: string;
  country: Country;
  registeredAt: string;
  paket: string;
};

export type TAlert = {
  id: string;
  type: 'info' | 'warning' | 'success' | 'error';
  title: string;
  message: string;
  timestamp: string;
};

export type TDashboardData = {
  stats: TStatCard[];
  pipeline: TPipelineStage[];
  recentParticipants: TRecentParticipant[];
  alerts: TAlert[];
};
```

- [ ] **Step 2: Commit**

```bash
git add -A && git commit -m "feat(dashboard): add type definitions"
```

---

### Task 2: Dashboard Mock Data

**Files:**
- Create: `apps/kd-admin/hooks/dashboard/constant.ts`

- [ ] **Step 1: Create mock data**

Mock data should include:
- 4 stat cards: Total Peserta (1247, +12.5%), Lowongan Aktif (34, +5.2%), Visa Dalam Proses (89, -2.1%), Sudah Berangkat (456, +8.7%)
- 14 pipeline stages with realistic counts (descending funnel)
- 5 recent participants with Indonesian names, various stages
- 3 alerts (info, warning, error)

- [ ] **Step 2: Commit**

```bash
git add -A && git commit -m "feat(dashboard): add mock data"
```

---

### Task 3: Dashboard Hook & Request

**Files:**
- Create: `apps/kd-admin/hooks/dashboard/request.ts`
- Create: `apps/kd-admin/hooks/dashboard/hook.ts`
- Create: `apps/kd-admin/hooks/dashboard/index.ts`

- [ ] **Step 1: Create request.ts**

```typescript
import { MOCK_DASHBOARD_DATA } from './constant';
import { TDashboardData } from './type.d';

export async function getDashboardData(): Promise<TDashboardData> {
  // TODO: Replace with real API call
  return new Promise((resolve) => {
    setTimeout(() => resolve(MOCK_DASHBOARD_DATA), 500);
  });
}
```

- [ ] **Step 2: Create hook.ts**

```typescript
import { useQuery } from '@tanstack/react-query';
import { getDashboardData } from './request';

export function useDashboard() {
  return useQuery({
    queryKey: ['admin-dashboard'],
    queryFn: getDashboardData,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
}
```

- [ ] **Step 3: Create index.ts barrel export**

```typescript
export * from './type.d';
export * from './hook';
export * from './request';
export { MOCK_DASHBOARD_DATA } from './constant';
```

- [ ] **Step 4: Commit**

```bash
git add -A && git commit -m "feat(dashboard): add hook and request layer"
```

---

## Chunk 2: Dashboard UI Components

### Task 4: StatCard Component

**Files:**
- Create: `apps/kd-admin/modules/dashboard/components/stat-card.tsx`

- [ ] **Step 1: Build StatCard**

Props: `{ label, value, change, icon }`
- Card putih rounded-xl shadow-sm padding 6
- Icon dalam circle bg-red-50 text-red-500 (lucide-react: Users, Briefcase, FileText, Plane)
- Value font-bold text-2xl
- Label text-gray-500
- Badge persentase: hijau+arrow up jika positif, merah+arrow down jika negatif
- Hover: shadow-md transition

- [ ] **Step 2: Commit**

```bash
git add -A && git commit -m "feat(dashboard): add StatCard component"
```

---

### Task 5: PipelineFunnel Component

**Files:**
- Create: `apps/kd-admin/modules/dashboard/components/pipeline-funnel.tsx`

- [ ] **Step 1: Build PipelineFunnel**

Props: `{ stages: TPipelineStage[] }`
- Card putih rounded-xl, heading "Pipeline Peserta"
- 14 horizontal bars tersusun vertikal
- Setiap bar: label tahap di kiri (w-36 text-sm), bar berwarna di kanan (width proporsional terhadap count tertinggi, min 5%), angka count di dalam bar
- Bar rounded-r-md

- [ ] **Step 2: Commit**

```bash
git add -A && git commit -m "feat(dashboard): add PipelineFunnel component"
```

---

### Task 6: RecentParticipants Component

**Files:**
- Create: `apps/kd-admin/modules/dashboard/components/recent-participants.tsx`

- [ ] **Step 1: Build RecentParticipants**

Props: `{ participants: TRecentParticipant[] }`
- Card putih rounded-xl, heading "Peserta Terbaru" + tombol "Lihat Semua" (text-red-500)
- Tabel: Nama (font-medium + email text-gray-400 text-xs), Tahap (badge berwarna), Negara (flag + nama), Paket, Terdaftar (format relatif)
- Hover row: bg-gray-50
- Responsive: scroll horizontal di mobile

- [ ] **Step 2: Commit**

```bash
git add -A && git commit -m "feat(dashboard): add RecentParticipants component"
```

---

### Task 7: AlertPanel Component

**Files:**
- Create: `apps/kd-admin/modules/dashboard/components/alert-panel.tsx`

- [ ] **Step 1: Build AlertPanel**

Props: `{ alerts: TAlert[] }`
- Card putih rounded-xl, heading "Notifikasi"
- List alert cards vertikal
- Setiap alert: icon kiri (Info/AlertTriangle/CheckCircle/XCircle), title, message, timestamp
- Background sesuai tipe: bg-blue-50/bg-yellow-50/bg-green-50/bg-red-50
- Border-l-4 matching color

- [ ] **Step 2: Commit**

```bash
git add -A && git commit -m "feat(dashboard): add AlertPanel component"
```

---

### Task 8: Dashboard Module Assembly

**Files:**
- Modify: `apps/kd-admin/modules/dashboard/module.tsx`
- Modify: `apps/kd-admin/app/dashboard/page.tsx`

- [ ] **Step 1: Build module.tsx**

- Import useDashboard hook + all 4 components
- Grid 4 kolom stat cards (responsive: 1 mobile / 2 tablet / 4 desktop)
- Baris kedua: PipelineFunnel (2/3 width) + AlertPanel (1/3 width)
- Baris ketiga: RecentParticipants (full width)
- Loading state: skeleton animate-pulse
- Error state: pesan error + tombol retry

- [ ] **Step 2: Update dashboard/page.tsx**

Import DashboardModule dalam BaseLayout.

- [ ] **Step 3: Verify build**

```bash
yarn kd-admin:build
```

- [ ] **Step 4: Commit**

```bash
git add -A && git commit -m "feat(dashboard): assemble dashboard module with all components"
```

---

## Chunk 3: Peserta Data Layer

### Task 9: Peserta Types

**Files:**
- Create: `apps/kd-admin/hooks/peserta/type.d.ts`

- [ ] **Step 1: Create peserta type definitions**

```typescript
import { PipelineStep, PipelineHistoryEntry } from '../../types/pipeline';
import { Country, DocumentStatus } from '../../types/common';

export type TParticipant = {
  id: string;
  name: string;
  email: string;
  phone: string;
  gender: 'laki-laki' | 'perempuan';
  birthDate: string;
  address: string;
  stage: PipelineStep;
  stageLabel: string;
  country: Country;
  paket: string;
  registeredAt: string;
  avatar?: string;
  documents: TParticipantDocument[];
  pipelineHistory: PipelineHistoryEntry[];
  status: 'active' | 'inactive' | 'suspended';
};

export type TParticipantDocument = {
  id: string;
  type: 'paspor' | 'ijazah' | 'sertifikat-bahasa' | 'skck' | 'surat-sehat' | 'cv' | 'foto';
  fileName: string;
  fileUrl: string;
  status: DocumentStatus;
  uploadedAt: string;
  reviewedBy?: string;
  notes?: string;
};

export type TParticipantFilters = {
  search?: string;
  stage?: PipelineStep;
  country?: Country;
  paket?: string;
  status?: 'active' | 'inactive' | 'suspended';
  page?: number;
  limit?: number;
};
```

- [ ] **Step 2: Commit**

```bash
git add -A && git commit -m "feat(peserta): add type definitions"
```

---

### Task 10: Peserta Mock Data

**Files:**
- Create: `apps/kd-admin/hooks/peserta/constant.ts`

- [ ] **Step 1: Create 20 mock participants**

Realistic Indonesian names, spread across various pipeline stages, 3-5 documents each with mixed statuses.

- [ ] **Step 2: Commit**

```bash
git add -A && git commit -m "feat(peserta): add mock data with 20 participants"
```

---

### Task 11: Peserta Hook & Request

**Files:**
- Create: `apps/kd-admin/hooks/peserta/request.ts`
- Create: `apps/kd-admin/hooks/peserta/hook.ts`
- Create: `apps/kd-admin/hooks/peserta/index.ts`

- [ ] **Step 1: Create request.ts**

Functions:
- `getParticipants(filters?: TParticipantFilters)` → paginated
- `getParticipantById(id: string)` → detail
- `updateParticipantStatus(id: string, newStage: PipelineStep, reason?: string)` → void
- `verifyDocument(docId: string, status: DocumentStatus, notes?: string)` → void

All use mock data with 500ms delay.

- [ ] **Step 2: Create hook.ts**

Hooks:
- `useParticipants(filters)` → useQuery
- `useParticipantDetail(id)` → useQuery
- `useUpdateStatus()` → useMutation + invalidate
- `useVerifyDocument()` → useMutation + invalidate

- [ ] **Step 3: Create index.ts barrel export**

- [ ] **Step 4: Commit**

```bash
git add -A && git commit -m "feat(peserta): add hooks and request layer"
```

---

## Chunk 4: Peserta UI — List Page

### Task 12: Participant Filters Component

**Files:**
- Create: `apps/kd-admin/modules/peserta/components/participant-filters.tsx`

- [ ] **Step 1: Build filters**

- Search input (placeholder: "Cari nama atau email...") with debounce 300ms
- Filter dropdowns: Stage (14 pilihan), Negara (Jepang/Korea), Paket, Status
- Reset filters button

- [ ] **Step 2: Commit**

```bash
git add -A && git commit -m "feat(peserta): add participant filters component"
```

---

### Task 13: Participant Table Component

**Files:**
- Create: `apps/kd-admin/modules/peserta/components/participant-table.tsx`

- [ ] **Step 1: Build table**

Columns: Avatar+Nama (avatar circle 32px + nama + email), Stage (badge berwarna), Negara (flag + nama), Paket, Tanggal Daftar (dd MMM yyyy), Aksi (tombol Lihat Detail)
- Pagination: showing X-Y of Z, prev/next, per page 10/25/50
- Klik Lihat Detail: router.push ke /peserta/[id]

- [ ] **Step 2: Commit**

```bash
git add -A && git commit -m "feat(peserta): add participant table component"
```

---

### Task 14: Peserta List Module + Page

**Files:**
- Create: `apps/kd-admin/modules/peserta/module.tsx`
- Create: `apps/kd-admin/app/peserta/page.tsx`

- [ ] **Step 1: Build module.tsx**

- Heading "Kelola Peserta" + badge total count
- ParticipantFilters
- ParticipantTable
- Loading skeleton + error state
- Wire filter state to useParticipants hook

- [ ] **Step 2: Create page.tsx**

```typescript
import PesertaModule from '../../modules/peserta/module';
import BaseLayout from '../../modules/base/BaseLayout';

export default function PesertaPage() {
  return (
    <BaseLayout>
      <PesertaModule />
    </BaseLayout>
  );
}
```

- [ ] **Step 3: Verify build**

```bash
yarn kd-admin:build
```

- [ ] **Step 4: Commit**

```bash
git add -A && git commit -m "feat(peserta): add list page with filters and pagination"
```

---

## Chunk 5: Peserta UI — Detail Page

### Task 15: Participant Header Component

**Files:**
- Create: `apps/kd-admin/modules/peserta/detail/components/participant-header.tsx`

- [ ] **Step 1: Build header**

- Avatar 80px, nama text-xl font-bold, email, phone, stage badge besar
- Info grid 4 card mini: Negara (flag+nama), Paket, Terdaftar Sejak, Status badge

- [ ] **Step 2: Commit**

```bash
git add -A && git commit -m "feat(peserta): add participant header component"
```

---

### Task 16: Document Review Component

**Files:**
- Create: `apps/kd-admin/modules/peserta/detail/components/document-review.tsx`

- [ ] **Step 1: Build document review**

- Heading "Dokumen", grid card per dokumen
- Each card: icon file, nama file, tipe dokumen, status badge (pending kuning/approved hijau/rejected merah), tanggal upload
- If pending: tombol Approve (hijau) + Reject (merah) + textarea catatan
- Use useVerifyDocument mutation

- [ ] **Step 2: Commit**

```bash
git add -A && git commit -m "feat(peserta): add document review component"
```

---

### Task 17: Progress Timeline Component

**Files:**
- Create: `apps/kd-admin/modules/peserta/detail/components/progress-timeline.tsx`

- [ ] **Step 1: Build timeline**

- Timeline vertikal 14 tahap
- Tahap dilalui: circle hijau + garis solid
- Tahap saat ini: circle biru + pulse animation
- Tahap belum: circle gray + dashed line
- Label + tanggal masuk per tahap (dari pipelineHistory)

- [ ] **Step 2: Commit**

```bash
git add -A && git commit -m "feat(peserta): add progress timeline component"
```

---

### Task 18: Status Updater Component

**Files:**
- Create: `apps/kd-admin/modules/peserta/detail/components/status-updater.tsx`

- [ ] **Step 1: Build status updater**

- Dropdown/select 14 tahap pipeline
- On change: modal konfirmasi "Ubah status [nama] dari [stage lama] ke [stage baru]?"
- Textarea alasan (opsional)
- Tombol Konfirmasi + Batal
- Use useUpdateStatus mutation
- Loading spinner, toast success/error

- [ ] **Step 2: Commit**

```bash
git add -A && git commit -m "feat(peserta): add status updater component"
```

---

### Task 19: Peserta Detail Module + Page

**Files:**
- Create: `apps/kd-admin/modules/peserta/detail/module.tsx`
- Create: `apps/kd-admin/app/peserta/[id]/page.tsx`

- [ ] **Step 1: Build detail module**

- Breadcrumb: Peserta > [nama]
- ParticipantHeader
- StatusUpdater
- DocumentReview
- ProgressTimeline
- Loading skeleton + error state
- Wire useParticipantDetail hook

- [ ] **Step 2: Create [id]/page.tsx**

```typescript
import PesertaDetailModule from '../../../modules/peserta/detail/module';
import BaseLayout from '../../../modules/base/BaseLayout';

export default function PesertaDetailPage({ params }: { params: { id: string } }) {
  return (
    <BaseLayout>
      <PesertaDetailModule id={params.id} />
    </BaseLayout>
  );
}
```

- [ ] **Step 3: Verify build**

```bash
yarn kd-admin:build
```

- [ ] **Step 4: Commit**

```bash
git add -A && git commit -m "feat(peserta): add detail page with header, documents, timeline, and status updater"
```

---

## Summary

| Task | Description | Commit |
|---|---|---|
| 1 | Dashboard Types | `feat(dashboard): add type definitions` |
| 2 | Dashboard Mock Data | `feat(dashboard): add mock data` |
| 3 | Dashboard Hook & Request | `feat(dashboard): add hook and request layer` |
| 4 | StatCard Component | `feat(dashboard): add StatCard component` |
| 5 | PipelineFunnel Component | `feat(dashboard): add PipelineFunnel component` |
| 6 | RecentParticipants Component | `feat(dashboard): add RecentParticipants component` |
| 7 | AlertPanel Component | `feat(dashboard): add AlertPanel component` |
| 8 | Dashboard Module Assembly | `feat(dashboard): assemble dashboard module` |
| 9 | Peserta Types | `feat(peserta): add type definitions` |
| 10 | Peserta Mock Data | `feat(peserta): add mock data` |
| 11 | Peserta Hook & Request | `feat(peserta): add hooks and request layer` |
| 12 | Participant Filters | `feat(peserta): add filters component` |
| 13 | Participant Table | `feat(peserta): add table component` |
| 14 | Peserta List Module + Page | `feat(peserta): add list page` |
| 15 | Participant Header | `feat(peserta): add header component` |
| 16 | Document Review | `feat(peserta): add document review` |
| 17 | Progress Timeline | `feat(peserta): add progress timeline` |
| 18 | Status Updater | `feat(peserta): add status updater` |
| 19 | Peserta Detail Module + Page | `feat(peserta): add detail page` |

**Total: 19 tasks, ~8 hari**

After completing Phase 2, proceed to Phase 3: `2026-03-14-phase-03-lowongan-matching-rekrutmen.md`
